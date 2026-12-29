'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '@/lib/api';
import { formatMuMobile, muMobileError, normaliseMuMobile } from '@/lib/phone';
import { useReveal } from '@/lib/useReveal';
import { useDropInfo } from '@/lib/useDropInfo';
import { track } from '@/lib/track';
import { MerchantsView, type MerchantsModel } from './MerchantsView';
import './Merchants.css';

const TYPES = ['Restaurant or café', 'Shop', 'Hotel or spa', 'Activity', 'Other'] as const;
const GARLAND_SWAGS = [1, 2, 3, 4, 5, 6];

/** Merchant close ("Want to be the next drop?") with the interest form, and the page footer. */
export function Merchants() {
  const rootRef = useReveal();
  const [biz, setBiz] = useState('');
  const [person, setPerson] = useState('');
  const [digits, setDigits] = useState('');
  const [type, setType] = useState(-1);
  const [town, setTown] = useState('');
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState(false);

  const okBiz = biz.trim().length > 1;
  const okName = person.trim().length > 1;
  const okPhone = muMobileError(digits) === '';

  const typeProps = (i: number) => ({
    cls: type === i ? 'is-on' : '',
    pressed: type === i,
    pick: () => setType(type === i ? -1 : i),
  });
  const t = [0, 1, 2, 3, 4].map(typeProps);

  // Phones: the form waits behind one button, so diners scrolling past aren't faced with five fields.
  const [open, setOpen] = useState(false);
  const info = useDropInfo();
  const m: MerchantsModel = {
    info,
    fxSwags: GARLAND_SWAGS,
    biz, person, town,
    phone: formatMuMobile(digits),
    showForm: !done,
    open,
    openForm: () => {
      setOpen(true);
      track('merchant_form_open');
      setTimeout(() => document.getElementById('mer-biz')?.focus(), 60);
    },
    sending,
    sendErr,
    done,
    errBiz: tried && !okBiz,
    errName: tried && !okName,
    errPhone: tried && !okPhone,
    bizCls: tried && !okBiz ? 'is-bad' : '',
    nameCls: tried && !okName ? 'is-bad' : '',
    phoneCls: tried && !okPhone ? 'is-bad' : '',
    setBiz: (e: ChangeEvent<HTMLInputElement>) => setBiz(e.target.value),
    setPerson: (e: ChangeEvent<HTMLInputElement>) => setPerson(e.target.value),
    setTown: (e: ChangeEvent<HTMLInputElement>) => setTown(e.target.value),
    setPhone: (e: ChangeEvent<HTMLInputElement>) => setDigits(normaliseMuMobile(e.target.value)),
    k0: t[0].cls, p0: t[0].pressed, pick0: t[0].pick,
    k1: t[1].cls, p1: t[1].pressed, pick1: t[1].pick,
    k2: t[2].cls, p2: t[2].pressed, pick2: t[2].pick,
    k3: t[3].cls, p3: t[3].pressed, pick3: t[3].pick,
    k4: t[4].cls, p4: t[4].pressed, pick4: t[4].pick,
    submit: async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (sending) return;
      if (!(okBiz && okName && okPhone)) {
        setTried(true);
        return;
      }
      setSending(true);
      setSendErr(false);
      try {
        const res = await api.merchantInterest({ business: biz.trim(), name: person.trim(), phone: digits, type: type >= 0 ? TYPES[type] : null, town: town.trim() });
        if (res.ok) setDone(true);
        else if (res.error === 'invalid') setTried(true);
        else setSendErr(true);
      } catch {
        setSendErr(true);
      } finally {
        setSending(false);
      }
    },
    again: () => {
      setBiz('');
      setPerson('');
      setDigits('');
      setType(-1);
      setTown('');
      setTried(false);
      setDone(false);
    },
  };
  return <MerchantsView m={m} rootRef={rootRef} />;
}
