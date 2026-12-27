"use client";

import { useState } from "react";
import Link from "next/link";

/* "What do you need?" in the Services hero: pick a situation, get one
 * service. The first is chosen on the server, so the panel always shows an
 * answer, with or without script. */
export type Need = { need: string; t: string; d: string; href: string };

export default function ServiceFinder({ needs }: { needs: Need[] }) {
  const [on, setOn] = useState(0);
  const n = needs[on];
  return (
    <div className="svx-find">
      <fieldset>
        <legend>What do you need?</legend>
        {needs.map((x, i) => (
          <label key={x.need}>
            <input type="radio" name="svx-need" id={`svx-need-${i}`} checked={i === on} onChange={() => setOn(i)} />
            <span>{x.need}</span>
          </label>
        ))}
      </fieldset>
      <div className="svx-ans" aria-live="polite">
        <span className="svx-ans-l">We&rsquo;d suggest</span>
        <b>{n.t}</b>
        <p>{n.d}</p>
        <Link href={n.href}>See how it works
          <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
    </div>
  );
}
