'use client';

import { useCallback, useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '@/lib/api';
import { DROP, codeGroups, whatsappShareUrl } from '@/lib/drop';
import { FIRST_DOOR, directionsUrl, type DropDoor } from '@/lib/doors';
import { useDropInfo } from '@/lib/useDropInfo';
import { REDEEM_EVENT, type RedeemDetail } from '@/lib/redeemIntent';
import { track } from '@/lib/track';
import { formatMuMobile, maskMuMobile, muMobileError, normaliseMuMobile, type MuMobileError } from '@/lib/phone';
import { DropTileView, type DropTileModel } from './DropTileView';
import { RedeemSheet, usePhoneScreen } from './RedeemSheet';
import './DropTile.css';

/**
 * The deal tile, which is also the whole redeem flow, in place ("the tile is the ticket"):
 * deal -> phone (Mauritian number + consent) -> otp (6-digit SMS code) -> details (new numbers: name + email,
 * which creates their PassPrivé account) -> code (verified: type the PIN the restaurant's staff give you).
 * The code is never shown: it only ties the redemption to the verified number. Side states: used, soldout, listed.
 */
export type DropStep = 'deal' | 'phone' | 'otp' | 'details' | 'code' | 'used' | 'soldout' | 'listed';

/** Shown in previews that start on a later step (no real code has been issued there). */
const SAMPLE_CODE = `${DROP.codePrefix} 482 917`;
const RESEND_SECONDS = 30;

/**
 * The guest's code, remembered on this device for this drop, so coming back never restarts the flow.
 * One deal per number per restaurant per day (Mauritius time): `used` maps restaurant id -> when it was last
 * redeemed there; only a redemption today blocks that restaurant. So the same
 * code opens on "validated" at a restaurant already used and on the code at every other one.
 */
type Ticket = { phone: string; code: string; used: Record<string, string> };
const TICKET_KEY = `pp-drop-ticket:${DROP.consentVersion}`;

function loadTicket(): Ticket | null {
  try {
    const t = JSON.parse(localStorage.getItem(TICKET_KEY) || 'null') as Partial<Ticket> | null;
    if (!t || typeof t.phone !== 'string' || typeof t.code !== 'string') return null;
    return { phone: t.phone, code: t.code, used: t.used && typeof t.used === 'object' ? t.used : {} };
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

/** A date as YYYY-MM-DD in Mauritius, so "today" matches the server's one-deal-a-day rule. */
const mauritiusDay = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Indian/Mauritius' }).format(d);
/** Redeemed here today (Mauritius time)? Yesterday's redemption no longer blocks this restaurant's deal. */
const usedToday = (iso: string | undefined) => !!iso && !Number.isNaN(Date.parse(iso)) && mauritiusDay(new Date(iso)) === mauritiusDay(new Date());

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
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [detailsErr, setDetailsErr] = useState('');
  const [detailsBusy, setDetailsBusy] = useState(false);

  const phoneRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);
  const pinRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const uid = useId();
  const info = useDropInfo();

  useEffect(() => {
    if (step !== 'otp' || secs <= 0) return;
    const t = setTimeout(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(t);
  }, [step, secs]);

  // Move focus into the step that just opened (not on first render, so the page never jumps).
  const focusNext = useRef<'phone' | 'agree' | 'otp' | 'pin' | 'name' | null>(null);
  useEffect(() => {
    const which = focusNext.current;
    if (!which) return;
    focusNext.current = null;
    const el =
      which === 'phone' ? phoneRef.current
      : which === 'agree' ? document.getElementById(`${uid}-agree`)
      : which === 'otp' ? otpRef.current
      : which === 'name' ? nameRef.current
      : pinRef.current;
    const t = setTimeout(() => el?.focus({ preventScroll: true }), 80);
    return () => clearTimeout(t);
  });

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  /** The code has been redeemed (by the coupon code here, or by staff on their screen): never ask again. */
  const markUsed = useCallback((phone: string, usedCode: string, at: string | null, restaurantId: string) => {
    setUsedAt(at);
    setPinValue('');
    setPinErr('');
    setStep('used');
    const t = loadTicket();
    const used = t && t.code === usedCode ? t.used : {};
    saveTicket({ phone, code: usedCode, used: { ...used, [restaurantId]: at ?? new Date().toISOString() } });
  }, []);

  // Coming back to the page, or picking another restaurant's card: open on the code, or on "validated" if
  // this number already redeemed at this restaurant (it can still redeem at the others).
  const doorId = door.id;
  useEffect(() => {
    if (initialStep !== 'deal') return;
    const t = loadTicket();
    if (!t) return;
    let live = true;
    const open = (next: DropStep, at: string | null = null) => {
      if (!live) return;
      setDigits(t.phone);
      setCode(t.code);
      setUsedAt(at);
      setPinValue('');
      setPinErr('');
      setStep((s) => (s === 'deal' || s === 'code' || s === 'used' ? next : s));
    };
    const known = t.used[doorId];
    if (usedToday(known)) {
      void Promise.resolve().then(() => open('used', known));
    } else {
      // Staff may have validated it here since: ask before showing the code again.
      api.codeStatus({ phone: t.phone, code: t.code, restaurantId: doorId }).then(
        (r) => {
          if (!live) return;
          if (r.status === 'used') markUsed(t.phone, t.code, r.usedAt, doorId);
          else if (r.status === 'valid' || r.status === 'error') open('code');
          else saveTicket(null);
        },
        () => open('code'),
      );
    }
    return () => {
      live = false;
    };
  }, [initialStep, markUsed, doorId]);


  const goPhone = (list: boolean) => {
    setWaitlist(list);
    setApiError('');
    setStep('phone');
    focusNext.current = 'phone';
  };

  // "Redeem" from the stories, the FAQ or the floating number box: start the flow here, but only from the deal
  // itself (a guest who already has a code, or a sold-out drop, stays where they are). A number typed in the box
  // comes through filled in; focus then goes to the consent box, the one thing left before the SMS is sent.
  const closed = !!info?.closed;
  useEffect(() => {
    const onRedeem = (e: Event) => {
      if (step !== 'deal' || closed) return;
      const phone = normaliseMuMobile((e as CustomEvent<RedeemDetail>).detail?.phone ?? '');
      goPhone(false);
      if (phone) {
        setDigits(phone);
        setErrPhone(muMobileError(phone));
        focusNext.current = 'agree';
      }
    };
    window.addEventListener(REDEEM_EVENT, onRedeem);
    return () => window.removeEventListener(REDEEM_EVENT, onRedeem);
  });

  const sendOtp = async (): Promise<boolean> => {
    setBusy(true);
    setApiError('');
    try {
      const res = await api.requestOtp({ phone: digits, consent: agreed, consentVersion: DROP.consentVersion, mode: waitlist ? 'list' : 'claim' });
      if (res.ok) {
        setSecs(res.resendAfterSec);
        track('drop_otp_sent', { drop: door.name });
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
        track('drop_otp_verified', { drop: door.name, next: res.outcome });
        if (res.outcome === 'details') {
          setDetailsErr('');
          setStep('details');
          focusNext.current = 'name';
        } else showIssued(res);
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

  /** The server issued a code (or put the guest on the list): show it, remembered on this device. */
  const showIssued = (res: { outcome: 'code'; code: string; redeemedAt: string | null } | { outcome: 'listed' }) => {
    if (res.outcome === 'listed') {
      setStep('listed');
      return;
    }
    setCode(res.code);
    const t = loadTicket();
    saveTicket({ phone: digits, code: res.code, used: t && t.code === res.code ? t.used : {} });
    setStep('code');
    focusNext.current = 'pin';
    // Already redeemed at this restaurant with this number? The status check flips the tile to "validated".
    api.codeStatus({ phone: digits, code: res.code, restaurantId: door.id }).then(
      (r) => r.status === 'used' && markUsed(digits, res.code, r.usedAt, door.id),
      () => {},
    );
  };

  const submitDetails = async () => {
    if (detailsBusy) return;
    if (fullName.trim().length < 2) {
      setDetailsErr('Enter your full name.');
      nameRef.current?.focus({ preventScroll: true });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setDetailsErr('Enter a valid email address.');
      return;
    }
    setDetailsBusy(true);
    setDetailsErr('');
    try {
      const res = await api.registerDrop({ fullName: fullName.trim(), email: email.trim() });
      if (res.ok) {
        track('drop_details_done', { drop: door.name });
        showIssued(res);
        return;
      }
      if (res.error === 'invalid_name') setDetailsErr('Enter your full name.');
      else if (res.error === 'invalid_email') setDetailsErr('Enter a valid email address.');
      else if (res.error === 'email_taken') setDetailsErr('This email is already used by another PassPrivé account. Try another email.');
      else if (res.error === 'expired') {
        setOtpValue('');
        setOtpErrText('');
        setApiError('Your verification expired. Request a new code to continue.');
        setStep('phone');
        focusNext.current = 'phone';
      } else setDetailsErr('Something went wrong on our side. Try again.');
    } catch {
      setDetailsErr('No connection. Check your signal and try again.');
    } finally {
      setDetailsBusy(false);
    }
  };

  const submitPin = async () => {
    if (pinBusy) return;
    if (!pin.trim()) {
      setPinErr('Enter the 4-digit PIN the merchant gave you.');
      pinRef.current?.focus({ preventScroll: true });
      return;
    }
    setPinBusy(true);
    setPinErr('');
    try {
      const res = await api.redeemWithPin({ phone: digits, code, pin: pin.trim(), restaurantId: door.id });
      if (res.ok) {
        track('drop_pin_validated', { drop: door.name });
        markUsed(digits, code, res.at, door.id);
        return;
      }
      setPinValue('');
      if (res.error === 'wrong_pin') setPinErr(`That PIN isn't right. ${res.triesLeft} ${res.triesLeft === 1 ? 'try' : 'tries'} left.`);
      else if (res.error === 'used') {
        const s = await api.codeStatus({ phone: digits, code, restaurantId: door.id }).catch(() => null);
        markUsed(digits, code, s?.usedAt ?? null, door.id);
        return;
      }
      else if (res.error === 'locked') setPinErr('Too many wrong PINs. Email hello@passpriveadmin.com and we will unlock it.');
      else if (res.error === 'expired') setPinErr('This drop has ended, so the deal can no longer be redeemed.');
      else if (res.error === 'not_enabled') setPinErr('PIN redemption is not available here today. Ask the merchant or email hello@passpriveadmin.com.');
      else if (res.error === 'not_partner') setPinErr(`${door.name} isn't taking part in this drop.`);
      else if (res.error === 'not_found') setPinErr("We couldn't find your sign-up. Tap Start over and verify your number again.");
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
  const inFlow = is('phone') || is('otp') || is('details');
  const cells = [0, 1, 2, 3, 4, 5].map((i) => ({
    v: otp[i] || '',
    cls: (otp[i] ? 'is-filled' : '') + (i === Math.min(otp.length, 5) && otp.length < 6 ? ' is-active' : ''),
  }));

  const offerLine = door.head.filter(Boolean).join(' ');

  const phoneScreen = usePhoneScreen();
  const sheet = phoneScreen && initialStep === 'deal' && inFlow;
  // Back button or X: return to the deal. The number and tick stay, so Redeem picks up where they left.
  const closeSheet = () => {
    track('drop_redeem_close', { drop: door.name, at: step });
    setStep('deal');
    setApiError('');
    setOtpValue('');
    setOtpErrText('');
  };
  // Verified inside the sheet: bring the tile (now the code) to the top of the screen.
  const wasSheet = useRef(false);
  useEffect(() => {
    if (wasSheet.current && !sheet && (step === 'code' || step === 'listed' || step === 'used')) {
      const el = document.getElementById('drop');
      if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60);
    }
    wasSheet.current = sheet;
  }, [sheet, step]);

  const m: DropTileModel = {
    merchant: door.name,
    offerLine,
    door,
    ids: { phone: `${uid}-phone`, help: `${uid}-phone-help`, agree: `${uid}-agree`, pin: `${uid}-pin`, name: `${uid}-name`, email: `${uid}-email` },
    info,
    code,
    codeGroups: codeGroups(code),
    apiError,
    busy,
    sendLabel: busy ? 'Sending…' : 'Send my code',
    otpErrText,
    directionsHref: directionsUrl(door),
    shareHref: whatsappShareUrl(),

    isDeal: is('deal'), isPhone: is('phone'), isOtp: is('otp'), isDetails: is('details'), isCode: is('code'),
    isUsed: is('used'), isOut: is('soldout'), isListed: is('listed'),
    showTab: true,
    isLive: !(is('soldout') || is('listed')),
    showPhoto: is('deal') || inFlow || is('soldout') || is('used') || is('listed'),
    showFlowRail: inFlow,
    mediaClass: (is('deal') || is('soldout') ? '' : 'dt-media--compact') + (is('soldout') || is('listed') ? ' dt-media--out' : ''),
    stripClass: is('deal') || is('soldout') ? '' : 'dt-strip--compact',
    headClass: is('deal') || is('soldout') ? '' : 'dt-head--compact',
    r1: is('phone') ? 'is-on' : 'is-done',
    r2: is('phone') ? '' : is('otp') || is('details') ? 'is-on' : 'is-done',
    r3: is('code') ? 'is-on' : '',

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
    verifyLabel: checking ? 'Checking…' : 'Verify my number',

    copied,
    notCopied: !copied,

    usedWhen: usedWhen(usedAt),

    pin,
    pinErr,
    pinLabel: pinBusy ? 'Checking…' : 'Validate my offer',
    setPin: (e: ChangeEvent<HTMLInputElement>) => {
      setPinValue(String(e.target.value || '').replace(/\D/g, '').slice(0, 6));
      setPinErr('');
    },
    submitPin: (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      void submitPin();
    },

    fullName,
    email,
    detailsErr,
    detailsLabel: detailsBusy ? 'Creating your account…' : 'Create account & continue',
    setFullName: (e: ChangeEvent<HTMLInputElement>) => {
      setFullName(e.target.value.slice(0, 80));
      setDetailsErr('');
    },
    setEmail: (e: ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value.slice(0, 120));
      setDetailsErr('');
    },
    submitDetails: (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      void submitDetails();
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

  // Phones: the number, SMS and details steps open as a full-screen sheet; the tile behind keeps the deal.
  if (sheet) {
    const behind: DropTileModel = {
      ...m,
      isDeal: true, isPhone: false, isOtp: false, isDetails: false,
      showFlowRail: false, mediaClass: '', stripClass: '', headClass: '',
    };
    return (
      <>
        <DropTileView m={behind} phoneRef={null} otpRef={null} pinRef={null} nameRef={null} />
        <RedeemSheet door={door} offerLine={offerLine} stage={is('phone') ? 1 : 2} onClose={closeSheet}>
          <DropTileView m={m} phoneRef={phoneRef} otpRef={otpRef} pinRef={pinRef} nameRef={nameRef} />
        </RedeemSheet>
      </>
    );
  }
  return <DropTileView m={m} phoneRef={phoneRef} otpRef={otpRef} pinRef={pinRef} nameRef={nameRef} />;
}
