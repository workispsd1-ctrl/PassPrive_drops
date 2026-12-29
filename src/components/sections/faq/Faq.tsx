'use client';

import { useState } from 'react';
import { useReveal } from '@/lib/useReveal';
import { useDropInfo } from '@/lib/useDropInfo';
import { FIRST_DOOR, type DropDoor } from '@/lib/doors';
import { useSelectedDrop } from '@/lib/selectedDrop';
import { requestRedeem } from '@/lib/redeemIntent';
import { track } from '@/lib/track';
import { FaqView, type FaqModel } from './FaqView';
import './Faq.css';

/** FAQ accordion: one answer open at a time, the first open by default. */
export function Faq({ doors }: { doors: DropDoor[] }) {
  const rootRef = useReveal();
  const [open, setOpen] = useState(0);
  const item = (i: number) => ({
    open: open === i,
    cls: open === i ? 'is-open' : '',
    toggle: () => setOpen(open === i ? -1 : i),
  });
  const [q0, q1, q2, q3] = [0, 1, 2, 3].map(item);
  const info = useDropInfo();
  const selected = useSelectedDrop();
  const door = doors[selected] ?? doors[0] ?? FIRST_DOOR;
  const m: FaqModel = {
    info,
    door,
    redeem: () => {
      track('drop_redeem_tap', { from: 'faq', drop: door.name });
      requestRedeem();
    },
    o0: q0.open, c0: q0.cls, t0: q0.toggle,
    o1: q1.open, c1: q1.cls, t1: q1.toggle,
    o2: q2.open, c2: q2.cls, t2: q2.toggle,
    o3: q3.open, c3: q3.cls, t3: q3.toggle,
  };
  return <FaqView m={m} rootRef={rootRef} />;
}
