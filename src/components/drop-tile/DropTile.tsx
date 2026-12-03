'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '@/lib/api';
import { DROP, codeGroups, whatsappShareUrl } from '@/lib/drop';
import { useDropInfo } from '@/lib/useDropInfo';
import { formatMuMobile, muMobileError, normaliseMuMobile, type MuMobileError } from '@/lib/phone';
import { DropTileView, type DropTileModel } from './DropTileView';
import './DropTile.css';

/**
 * The deal tile, which is also the whole redeem flow, in place ("the tile is the ticket"):
 * deal -> phone (number + consent) -> code (promo code on a gold tag)
 * -> venue (big code to show staff). Side states: used (validated at the venue), soldout, listed.
 */
export type DropStep = 'deal' | 'phone' | 'code' | 'venue' | 'used' | 'soldout' | 'listed';

/** Shown in previews that start on a later step (no real code has been issued there). */
const SAMPLE_CODE = `${DROP.codePrefix} 482 917`;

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
  const [copied, setCopied] = useState(false);
  const [how, setHow] = useState(false);
  const [waitlist, setWaitlist] = useState(false);
  const [code, setCode] = useState(SAMPLE_CODE);

  const phoneRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const uid = useId();
  const info = useDropInfo();


  // Move focus into the step that just opened (not on first render, so the page never jumps).
  const focusNext = useRef<'phone' | null>(null);
  useEffect(() => {
    const which = focusNext.current;
    if (!which) return;
    focusNext.current = null;
    const t = setTimeout(() => phoneRef.current?.focus({ preventScroll: true }), 80);
    return () => clearTimeout(t);
  });

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const goPhone = (list: boolean) => {
    setWaitlist(list);
    setApiError('');
    setStep('phone');
    focusNext.current = 'phone';
  };

  const claim = async () => {
    setBusy(true);
    setApiError('');
    try {
      const res = await api.claim({ phone: digits, consent: agreed, consentVersion: DROP.consentVersion, mode: waitlist ? 'list' : 'claim' });
      if (res.ok) {
        if (res.outcome === 'code') setCode(res.code);
        setStep(res.outcome === 'code' ? 'code' : 'listed');
        return;
      }
      if (res.error === 'invalid_phone') setErrPhone('start');
      else if (res.error === 'consent_required') setErrAgree(true);
      else setApiError('Something went wrong on our side. Try again.');
    } catch {
      setApiError('No connection. Check your signal and try again.');
    } finally {
      setBusy(false);
    }
  };

  // Every code issued, or past the end date (Drop tab of the Google Sheet): the deal opens on "sold out".
  const shown: DropStep = step === 'deal' && info?.closed ? 'soldout' : step;
  const is = (k: DropStep) => shown === k;
  const inFlow = is('phone');

  const m: DropTileModel = {
    ids: { phone: `${uid}-phone`, help: `${uid}-phone-help`, agree: `${uid}-agree` },
    info,
    code,
    codeGroups: codeGroups(code),
    apiError,
    busy,
    sendLabel: busy ? 'Getting your code…' : 'Get my code',
    directionsHref: DROP.directionsUrl,
    shareHref: whatsappShareUrl(),

    isDeal: is('deal'), isPhone: is('phone'), isCode: is('code'), isVenue: is('venue'),
    isUsed: is('used'), isOut: is('soldout'), isListed: is('listed'),
    showTab: !is('venue'),
    isLive: !(is('soldout') || is('listed')),
    showPhoto: is('deal') || inFlow || is('soldout') || is('used') || is('listed'),
    showFlowRail: inFlow,
    mediaClass: (is('deal') || is('soldout') ? '' : 'dt-media--compact') + (is('soldout') || is('listed') ? ' dt-media--out' : ''),
    stripClass: is('deal') || is('soldout') ? '' : 'dt-strip--compact',
    headClass: is('deal') || is('soldout') ? '' : 'dt-head--compact',
    r1: is('phone') ? 'is-on' : 'is-done',
    r2: is('code') ? 'is-on' : is('phone') ? '' : 'is-done',
    r3: is('venue') ? 'is-on' : '',

    phone: formatMuMobile(digits),
    agreed,
    errLen: errPhone === 'len',
    errStart: errPhone === 'start',
    errAgree,
    phoneFieldClass: errPhone ? 'is-err' : '',
    consentClass: errAgree ? 'is-err' : '',
    howOpen: how,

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
      await claim();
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
      setCopied(false);
      setHow(false);
      setWaitlist(false);
      setCode(SAMPLE_CODE);
    },
  };

  return <DropTileView m={m} phoneRef={phoneRef} />;
}
