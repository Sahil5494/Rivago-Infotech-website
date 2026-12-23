"use client";

import { useState } from "react";
import Link from "next/link";
import { CriterionIcon, type Criterion } from "./CriteriaWheel";

/* Cards that turn over: the title and its point on the front, the
 * detail on the back.
 *
 * A mouse turns a card by being over it — that is CSS alone. A tap, or Enter
 * on the title, turns it and turns it back, one card at a time; a mouse click
 * does nothing extra, or the card would stay turned after the cursor left.
 *
 * On phones a card does not turn: it opens downwards (see the stylesheet).
 *
 * It is the <li> that listens and the inner box that turns. If the turning
 * box were the target it would slip out from under the cursor edge-on and
 * flicker. Both faces share one grid cell, so a card is as tall as its
 * longer face. With reduced motion the faces cross-fade instead. */

/* `bt` titles the back when it says something new; `guide` links from it. */
export type FlipCard = { t: string; line: string; d: string; icon: Criterion["icon"]; bt?: string; guide?: { href: string; label: string } };

export default function FlipCards({ items }: { items: FlipCard[] }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <ul className="fl">
      {items.map((x, i) => (
        <li
          className={`fl-c gs${on === i ? " on" : ""}`}
          key={x.t}
          onClick={(e) => {
            if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
            setOn(on === i ? null : i);
          }}
        >
          <div className="fl-in">
            <div className="fl-f">
              <span className="fl-top">
                <CriterionIcon name={x.icon} />
                <svg className="fl-turn" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 3.5v11M3.5 9h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </span>
              <div>
                <h3 className="fl-t"><button type="button" aria-expanded={on === i} aria-controls={`fl-${i}`}>{x.t}</button></h3>
                <p className="fl-l">{x.line}</p>
              </div>
            </div>
            <div className="fl-b" id={`fl-${i}`}>
              <p className={`fl-bt${x.bt ? " own" : ""}`} aria-hidden={x.bt ? undefined : true}>{x.bt ?? x.t}</p>
              <p className="fl-d">{x.d}</p>
              {x.guide && <Link className="fl-g" href={x.guide.href} aria-label={x.guide.label} onClick={(e) => e.stopPropagation()}>Read the guide <span aria-hidden="true">&rarr;</span></Link>}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
