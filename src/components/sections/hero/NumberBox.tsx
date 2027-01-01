'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { requestRedeem } from '@/lib/redeemIntent';
import { track } from '@/lib/track';
import { formatMuMobile, muMobileError, normaliseMuMobile } from '@/lib/phone';

/**
 * The floating number box, fixed to the bottom of the screen on every size: +230 and one field. One verified
 * number gets one code that works at every live drop. It does not send the SMS itself: the consent box (and its
 * exact wording) lives in the tile's phone step, so a valid number opens that step filled in, one tick from sent.
 * Shown while the tile is on a deal; hidden once the guest is in the flow or holds a code, and near the merchants
 * form and footer so it never covers them.
 */
export function NumberBox({ drops }: { drops: number }) {
  const [show, setShow] = useState(false);
  const [digits, setDigits] = useState('');
  const [err, setErr] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const uid = useId();

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const onDeal = !!document.querySelector('#drop .dt-card--deal');
      const sheetOpen = !!document.querySelector('.rs');
      const mer = document.getElementById('merchants')?.getBoundingClientRect();
      const nearEnd = !!mer && mer.top < window.innerHeight * 0.75;
      // Keep it up while its own field has focus (the keyboard resizes the screen).
      const typing = document.activeElement === inputRef.current;
      setShow(typing || (onDeal && !sheetOpen && !nearEnd));
    };
    const onChange = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onChange, { passive: true });
    window.addEventListener('resize', onChange);
    // The tile changes step and the sheet opens without any scrolling: watch the DOM for those.
    const mo = new MutationObserver(onChange);
    const tile = document.getElementById('drop');
    if (tile) mo.observe(tile, { childList: true, subtree: true });
    mo.observe(document.body, { childList: true });
    return () => {
      window.removeEventListener('scroll', onChange);
      window.removeEventListener('resize', onChange);
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const onInput = (e: ChangeEvent<HTMLInputElement>) => {
    setDigits(normaliseMuMobile(e.target.value));
    setErr(false);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (muMobileError(digits)) {
      setErr(true);
      track('drop_numberbox_invalid', { len: digits.length });
      inputRef.current?.focus({ preventScroll: true });
      return;
    }
    track('drop_redeem_tap', { from: 'number_box' });
    inputRef.current?.blur();
    document.getElementById('drop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestRedeem({ phone: digits });
  };

  return (
    <form className={`pp nbx${show ? ' is-on' : ''}${err ? ' is-err' : ''}`} onSubmit={submit} noValidate aria-hidden={!show} inert={!show}>
      <p className="nbx-t">
        <span className="nbx-dot" aria-hidden="true" />
        {`Get all ${drops} deals free`}
        <span className="nbx-lt">· limited time</span>
      </p>
      <div className="nbx-row">
        <label className="nbx-inp" htmlFor={`${uid}-n`}>
          <span className="nbx-cc">
            <span className="nbx-flag" aria-hidden="true">🇲🇺 </span>+230
          </span>
          <input
            ref={inputRef}
            id={`${uid}-n`}
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="5XXX XXXX"
            maxLength={9}
            value={formatMuMobile(digits)}
            onChange={onInput}
            aria-label="Mobile number"
            aria-invalid={err}
            aria-describedby={err ? `${uid}-e` : `${uid}-f`}
          />
        </label>
        <button className="nbx-btn" type="submit">
          Redeem free
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
      {err ? (
        <p className="nbx-err" id={`${uid}-e`} role="alert">
          Enter an 8-digit Mauritius mobile number starting with 5.
        </p>
      ) : (
        <p className="nbx-fs" id={`${uid}-f`}>No app · No spam · One SMS code unlocks every drop</p>
      )}
    </form>
  );
}
