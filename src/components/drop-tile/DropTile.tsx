'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '@/lib/api';
import { DROP, codeGroups, whatsappShareUrl } from '@/lib/drop';
import { formatMuMobile, maskMuMobile, muMobileError, normaliseMuMobile, type MuMobileError } from '@/lib/phone';
import { DropTileView, type DropTileModel } from './DropTileView';
import './DropTile.css';

/**
 * The deal tile, which is also the whole redeem flow, in place ("the tile is the ticket"):
 * deal -> phone (number + consent) -> otp (6-digit SMS code) -> code (promo code on a gold tag)
 * -> venue (big code to show staff). Side states: used (validated at the venue), soldout, listed.
 */
export type DropStep = 'deal' | 'phone' | 'otp' | 'code' | 'venue' | 'used' | 'soldout' | 'listed';

/** Shown in previews that start on a later step (no real code has been issued there). */
const SAMPLE_CODE = `${DROP.codePrefix} 482 917`;
const RESEND_SECONDS = 30;

export interface DropTileProps {
  /** Starting step. The landing page uses "deal"; the preview pages use the others. */
  initialStep?: DropStep;
}

export function DropTile({ initialStep = 'deal' }: DropTileProps) {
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
  const [copied, setCopied] = useState(false);
  const [how, setHow] = useState(false);
  const [secs, setSecs] = useState(RESEND_SECONDS);
  const [waitlist, setWaitlist] = useState(false);
  const [code, setCode] = useState(SAMPLE_CODE);

  const phoneRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const uid = useId();

  // Resend countdown while the OTP step is open.
  useEffect(() => {
    if (step !== 'otp' || secs <= 0) return;
    const t = setTimeout(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearTimeout(t);
  }, [step, secs]);

  // Move focus into the step that just opened (not on first render, so the page never jumps).
  const focusNext = useRef<'phone' | 'otp' | null>(null);
  useEffect(() => {
    const which = focusNext.current;
    if (!which) return;
    focusNext.current = null;
    const el = which === 'phone' ? phoneRef.current : otpRef.current;
    const t = setTimeout(() => el?.focus({ preventScroll: true }), 80);
    return () => clearTimeout(t);
  });

  useEffect(() => () => clearTimeout(copyTimer.current), []);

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
      else if (res.error === 'rate_limited') setApiError('Too many codes requested for this number. Try again in 15 minutes.');
      else setApiError("We couldn't send the SMS. Try again.");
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
      const res = await api.verifyOtp({ phone: digits, otp: value, mode: waitlist ? 'list' : 'claim' });
      if (res.ok) {
        if (res.outcome === 'code') setCode(res.code);
        setStep(res.outcome === 'code' ? 'code' : 'listed');
        return;
      }
      setOtpValue('');
      if (res.error === 'wrong_code') setOtpErrText(`That code doesn't match. ${res.triesLeft} ${res.triesLeft === 1 ? 'try' : 'tries'} left.`);
      else if (res.error === 'expired') setOtpErrText('That code has expired. Tap resend for a new one.');
      else if (res.error === 'locked') setOtpErrText('Too many tries. This number is paused for 15 minutes.');
      else setOtpErrText('Something went wrong on our side. Try again.');
      focusNext.current = 'otp';
    } catch {
      setOtpValue('');
      setOtpErrText('No connection. Check your signal and try again.');
    } finally {
      setChecking(false);
    }
  };

  const is = (k: DropStep) => step === k;
  const inFlow = is('phone') || is('otp');
  const cells = [0, 1, 2, 3, 4, 5].map((i) => ({
    v: otp[i] || '',
    cls: (otp[i] ? 'is-filled' : '') + (i === Math.min(otp.length, 5) && otp.length < 6 ? ' is-active' : ''),
  }));

  const m: DropTileModel = {
    ids: { phone: `${uid}-phone`, help: `${uid}-phone-help`, agree: `${uid}-agree` },
    code,
    codeGroups: codeGroups(code),
    apiError,
    busy,
    sendLabel: busy ? 'Sending…' : 'Send my code',
    otpErrText,
    directionsHref: DROP.directionsUrl,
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
    verifyLabel: checking ? 'Checking…' : 'Reveal my code',
    copied,
    notCopied: !copied,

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
    closeVenue: () => setStep('code'),
    startOver: () => {
      setStep('deal');
      setDigits('');
      setAgreed(false);
      setErrPhone('');
      setErrAgree(false);
      setApiError('');
      setOtpValue('');
      setOtpErrText('');
      setChecking(false);
      setCopied(false);
      setHow(false);
      setSecs(RESEND_SECONDS);
      setWaitlist(false);
      setCode(SAMPLE_CODE);
    },
  };

  return <DropTileView m={m} phoneRef={phoneRef} otpRef={otpRef} />;
}
