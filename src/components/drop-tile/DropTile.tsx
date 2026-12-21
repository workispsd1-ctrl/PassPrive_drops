'use client';

import { useCallback, useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '@/lib/api';
import { DROP, codeGroups, whatsappShareUrl } from '@/lib/drop';
import { FIRST_DOOR, directionsUrl, type DropDoor } from '@/lib/doors';
import { useDropInfo } from '@/lib/useDropInfo';
import { formatMuMobile, maskMuMobile, muMobileError, normaliseMuMobile, type MuMobileError } from '@/lib/phone';
import { DropTileView, type DropTileModel } from './DropTileView';
import './DropTile.css';

/**
 * The deal tile, which is also the whole redeem flow, in place ("the tile is the ticket"):
 * deal -> phone (Mauritian number + consent) -> otp (6-digit SMS code) -> code (promo code on a gold tag)
 * -> venue (big code to show staff, or type the venue's PIN). Side states: used, soldout, listed.
 */
export type DropStep = 'deal' | 'phone' | 'otp' | 'code' | 'venue' | 'used' | 'soldout' | 'listed';

/** Shown in previews that start on a later step (no real code has been issued there). */
const SAMPLE_CODE = `${DROP.codePrefix} 482 917`;
const RESEND_SECONDS = 30;
const STATUS_POLL_MS = 5000;

/**
 * The guest's code, remembered on this device for this drop, so coming back never restarts the flow:
 * a used code opens straight on "validated", an unused one on the code. Per drop, via the consent version.
 */
type Ticket = { phone: string; code: string; usedAt: string | null };
const TICKET_KEY = `pp-drop-ticket:${DROP.consentVersion}`;

function loadTicket(): Ticket | null {
  try {
    const t = JSON.parse(localStorage.getItem(TICKET_KEY) || 'null') as Ticket | null;
    return t && typeof t.phone === 'string' && typeof t.code === 'string' ? t : null;
  } catch {
    return null;
  }
}
function saveTicket(t: Ticket | null) {
  try {
    if (t) localStorage.setItem(TICKET_KEY, JSON.stringify(t));
    else localStorage.removeItem(TICKET_KEY);
  } catch {
    // Private mode or storage full: the flow still works, it just isn't remembered.
  }
}

const usedWhen = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Indian/Mauritius' })
    : null;

export interface DropTileProps {
  /** Starting step. The landing page uses "deal"; the preview pages use the others. */
  initialStep?: DropStep;
  /** The drop to show. The landing page passes the card the guest picked; previews show Drop 01. */
  door?: DropDoor;
}

export function DropTile({ initialStep = 'deal', door = FIRST_DOOR }: DropTileProps) {
  const [step, setStep] = useState<DropStep>(initialStep);
  const [digits, setDigits] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errPhone, setErrPhone] = useState<MuMobileError>('');
  const [errAgree, setErrAgree] = useState(false);
  const [apiError, setApiError] = useState('');
  const [busy, setBusy] = useState(false);
  const [otp, setOtpValue] = useState('');
  const [otpErrText, setOtpErrText] = useState('');
  const [checking, setChecking] = useState(false);
  const [secs, setSecs] = useState(RESEND_SECONDS);
  const [copied, setCopied] = useState(false);
  const [how, setHow] = useState(false);
  const [waitlist, setWaitlist] = useState(false);
  const [code, setCode] = useState(SAMPLE_CODE);
  const [pin, setPinValue] = useState('');
  const [pinErr, setPinErr] = useState('');
  const [pinBusy, setPinBusy] = useState(false);
  const [usedAt, setUsedAt] = useState<string | null>(null);

  const phoneRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);
  const pinRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const uid = useId();
  const info = useDropInfo();

  useEffect(() => {
    if (step !== 'otp' || secs <= 0) return;
    const t = setTimeout(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(t);
  }, [step, secs]);

  // Move focus into the step that just opened (not on first render, so the page never jumps).
  const focusNext = useRef<'phone' | 'otp' | 'pin' | null>(null);
  useEffect(() => {
    const which = focusNext.current;
    if (!which) return;
    focusNext.current = null;
    const el = which === 'phone' ? phoneRef.current : which === 'otp' ? otpRef.current : pinRef.current;
    const t = setTimeout(() => el?.focus({ preventScroll: true }), 80);
    return () => clearTimeout(t);
  });

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  /** The code has been redeemed (by the coupon code here, or by staff on their screen): never ask again. */
  const markUsed = useCallback((phone: string, usedCode: string, at: string | null) => {
    setUsedAt(at);
    setPinValue('');
    setPinErr('');
    setStep('used');
    saveTicket({ phone, code: usedCode, usedAt: at });
  }, []);

  // Coming back to the page: pick up where this device left off.
  useEffect(() => {
    if (initialStep !== 'deal') return;
    const t = loadTicket();
    if (!t) return;
    let live = true;
    const open = (next: DropStep) => {
      if (!live) return;
      setDigits(t.phone);
      setCode(t.code);
      setStep((s) => (s === 'deal' ? next : s));
    };
    if (t.usedAt) {
      void Promise.resolve().then(() => {
        if (!live) return;
        setUsedAt(t.usedAt);
        open('used');
      });
    } else {
      // Staff may have validated it since: ask before showing the code again.
      api.codeStatus({ phone: t.phone, code: t.code }).then(
        (r) => {
          if (!live) return;
          if (r.status === 'used') {
            open('used');
            markUsed(t.phone, t.code, r.usedAt);
          } else if (r.status === 'valid' || r.status === 'error') open('code');
          else saveTicket(null);
        },
        () => open('code'),
      );
    }
    return () => {
      live = false;
    };
  }, [initialStep, markUsed]);

  // While the code is on screen, watch for staff validating it on their side, so the guest's screen
  // flips to "validated" and the coupon field goes away instead of asking to redeem a used code.
  const watching = (step === 'code' || step === 'venue') && digits.length === 8 && code !== SAMPLE_CODE;
  useEffect(() => {
    if (!watching) return;
    let live = true;
    const check = () => {
      if (document.visibilityState !== 'visible') return;
      api.codeStatus({ phone: digits, code }).then(
        (r) => {
          if (live && r.status === 'used') markUsed(digits, code, r.usedAt);
        },
        () => {},
      );
    };
    const timer = setInterval(check, STATUS_POLL_MS);
    document.addEventListener('visibilitychange', check);
    return () => {
      live = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, [watching, digits, code, markUsed]);

  const goPhone = (list: boolean) => {
    setWaitlist(list);
    setApiError('');
    setStep('phone');
    focusNext.current = 'phone';
  };

  const sendOtp = async (): Promise<boolean> => {
    setBusy(true);
    setApiError('');
    try {
      const res = await api.requestOtp({ phone: digits, consent: agreed, consentVersion: DROP.consentVersion, mode: waitlist ? 'list' : 'claim' });
      if (res.ok) {
        setSecs(res.resendAfterSec);
        return true;
      }
      if (res.error === 'invalid_phone') setErrPhone('start');
      else if (res.error === 'consent_required') setErrAgree(true);
      else if (res.error === 'rate_limited') {
        const s = res.retryAfterSec ?? 0;
        setApiError(s && s < 120 ? `Please wait ${s} seconds before asking for a new code.` : 'Too many codes requested for this number. Try again later.');
      } else setApiError("We couldn't send the SMS. Try again.");
      return false;
    } catch {
      setApiError('No connection. Check your signal and try again.');
      return false;
    } finally {
      setBusy(false);
    }
  };

  const verifyOtp = async (value: string) => {
    setChecking(true);
    try {
      const res = await api.verifyOtp({ phone: digits, otp: value, consent: agreed, consentVersion: DROP.consentVersion, mode: waitlist ? 'list' : 'claim' });
      if (res.ok) {
        if (res.outcome === 'code') {
          setCode(res.code);
          if (res.redeemedAt) markUsed(digits, res.code, res.redeemedAt);
          else {
            saveTicket({ phone: digits, code: res.code, usedAt: null });
            setStep('code');
          }
        } else setStep('listed');
        return;
      }
      setOtpValue('');
      if (res.error === 'wrong_code') {
        setOtpErrText(res.triesLeft > 0 ? `That code doesn't match. ${res.triesLeft} ${res.triesLeft === 1 ? 'try' : 'tries'} left.` : "That code doesn't match. Check the SMS and try again.");
      } else if (res.error === 'expired') setOtpErrText('That code has expired. Tap resend for a new one.');
      else if (res.error === 'locked') setOtpErrText('Too many tries. Request a new code in a little while.');
      else setOtpErrText('Something went wrong on our side. Try again.');
      focusNext.current = 'otp';
    } catch {
      setOtpValue('');
      setOtpErrText('No connection. Check your signal and try again.');
    } finally {
      setChecking(false);
    }
  };

  const submitPin = async () => {
    if (pinBusy) return;
    if (!pin.trim()) {
      setPinErr('Enter the coupon code the staff gave you.');
      pinRef.current?.focus({ preventScroll: true });
      return;
    }
    setPinBusy(true);
    setPinErr('');
    try {
      const res = await api.redeemWithPin({ phone: digits, code, pin: pin.trim() });
      if (res.ok) {
        markUsed(digits, code, res.at);
        return;
      }
      setPinValue('');
      if (res.error === 'wrong_pin') setPinErr(`That coupon code isn't right. Check the capital letters. ${res.triesLeft} ${res.triesLeft === 1 ? 'try' : 'tries'} left.`);
      else if (res.error === 'used') {
        const s = await api.codeStatus({ phone: digits, code }).catch(() => null);
        markUsed(digits, code, s?.usedAt ?? null);
        return;
      }
      else if (res.error === 'locked') setPinErr('Too many wrong coupon codes. Ask the staff to enter your code instead.');
      else if (res.error === 'expired') setPinErr('This drop has ended, so the code can no longer be used.');
      else if (res.error === 'not_enabled') setPinErr('Coupon validation is not available today. Show your code to the staff.');
      else if (res.error === 'not_found') setPinErr("We couldn't find this code. Show it to the staff instead.");
      else setPinErr('Something went wrong on our side. Try again.');
      focusNext.current = 'pin';
    } catch {
      setPinErr('No connection. Check your signal and try again.');
    } finally {
      setPinBusy(false);
    }
  };

  // Every code issued, or past the end date (Drop tab of the Google Sheet): the deal opens on "sold out".
  const shown: DropStep = step === 'deal' && info?.closed ? 'soldout' : step;
  const is = (k: DropStep) => shown === k;
  const inFlow = is('phone') || is('otp');
  const cells = [0, 1, 2, 3, 4, 5].map((i) => ({
    v: otp[i] || '',
    cls: (otp[i] ? 'is-filled' : '') + (i === Math.min(otp.length, 5) && otp.length < 6 ? ' is-active' : ''),
  }));

  const offerLine = door.head.filter(Boolean).join(' ');

  const m: DropTileModel = {
    merchant: door.name,
    offerLine,
    door,
    ids: { phone: `${uid}-phone`, help: `${uid}-phone-help`, agree: `${uid}-agree`, pin: `${uid}-pin` },
    info,
    code,
    codeGroups: codeGroups(code),
    apiError,
    busy,
    sendLabel: busy ? 'Sending…' : 'Send my code',
    otpErrText,
    directionsHref: directionsUrl(door),
    shareHref: whatsappShareUrl(),

    isDeal: is('deal'), isPhone: is('phone'), isOtp: is('otp'), isCode: is('code'), isVenue: is('venue'),
    isUsed: is('used'), isOut: is('soldout'), isListed: is('listed'),
    showTab: !is('venue'),
    isLive: !(is('soldout') || is('listed')),
    showPhoto: is('deal') || inFlow || is('soldout') || is('used') || is('listed'),
    showFlowRail: inFlow,
    mediaClass: (is('deal') || is('soldout') ? '' : 'dt-media--compact') + (is('soldout') || is('listed') ? ' dt-media--out' : ''),
    stripClass: is('deal') || is('soldout') ? '' : 'dt-strip--compact',
    headClass: is('deal') || is('soldout') ? '' : 'dt-head--compact',
    r1: is('phone') ? 'is-on' : 'is-done',
    r2: is('phone') ? '' : is('otp') ? 'is-on' : 'is-done',
    r3: is('code') || is('venue') ? 'is-on' : '',

    phone: formatMuMobile(digits),
    masked: maskMuMobile(digits),
    agreed,
    errLen: errPhone === 'len',
    errStart: errPhone === 'start',
    errAgree,
    phoneFieldClass: errPhone ? 'is-err' : '',
    consentClass: errAgree ? 'is-err' : '',
    howOpen: how,

    otp,
    cells,
    otpErr: otpErrText !== '',
    otpClass: otpErrText ? 'is-err' : '',
    resendWait: secs > 0,
    resendReady: secs <= 0,
    secsLabel: `0:${secs < 10 ? '0' : ''}${secs}`,
    verifyLabel: checking ? 'Checking…' : 'Reveal my code',

    copied,
    notCopied: !copied,

    usedWhen: usedWhen(usedAt),

    pin,
    pinErr,
    pinLabel: pinBusy ? 'Checking…' : 'Validate my offer',
    setPin: (e: ChangeEvent<HTMLInputElement>) => {
      setPinValue(String(e.target.value || '').replace(/\s/g, '').slice(0, 32));
      setPinErr('');
    },
    submitPin: (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      void submitPin();
    },

    redeem: () => goPhone(false),
    tellMe: () => goPhone(true),
    setPhone: (e: ChangeEvent<HTMLInputElement>) => {
      setDigits(normaliseMuMobile(e.target.value));
      setErrPhone('');
      setApiError('');
    },
    toggleAgree: () => {
      setAgreed((a) => !a);
      setErrAgree(false);
    },
    toggleHow: () => setHow((h) => !h),
    sendCode: async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (busy) return;
      const phoneErr = muMobileError(digits);
      if (phoneErr || !agreed) {
        setErrPhone(phoneErr);
        setErrAgree(!agreed);
        if (phoneErr) phoneRef.current?.focus({ preventScroll: true });
        return;
      }
      if (await sendOtp()) {
        setOtpValue('');
        setOtpErrText('');
        setStep('otp');
        focusNext.current = 'otp';
      }
    },
    changeNumber: () => {
      setOtpValue('');
      setOtpErrText('');
      setStep('phone');
      focusNext.current = 'phone';
    },
    resend: async () => {
      setOtpValue('');
      setOtpErrText('');
      await sendOtp();
      otpRef.current?.focus({ preventScroll: true });
    },
    setOtp: (e: ChangeEvent<HTMLInputElement>) => {
      const v = String(e.target.value || '').replace(/\D/g, '').slice(0, 6);
      setOtpValue(v);
      setOtpErrText('');
      if (v.length === 6 && !checking) void verifyOtp(v);
    },
    verify: (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (checking) return;
      if (otp.length === 6) void verifyOtp(otp);
      else {
        setOtpValue('');
        setOtpErrText('Enter the 6 digits from the SMS.');
        otpRef.current?.focus({ preventScroll: true });
      }
    },
    copy: () => {
      navigator.clipboard?.writeText(code).catch(() => {});
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    },
    showVenue: () => setStep('venue'),
    closeVenue: () => {
      setPinValue('');
      setPinErr('');
      setStep('code');
    },
    startOver: () => {
      setStep('deal');
      setDigits('');
      setAgreed(false);
      setErrPhone('');
      setErrAgree(false);
      setApiError('');
      setOtpValue('');
      setOtpErrText('');
      setCopied(false);
      setHow(false);
      setWaitlist(false);
      setCode(SAMPLE_CODE);
      setUsedAt(null);
      saveTicket(null);
      setPinValue('');
      setPinErr('');
    },
  };

  return <DropTileView m={m} phoneRef={phoneRef} otpRef={otpRef} pinRef={pinRef} />;
}
