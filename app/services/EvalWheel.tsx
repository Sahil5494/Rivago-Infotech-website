"use client";

import { useState, type CSSProperties } from "react";
import { CriterionIcon, type Criterion } from "@/components/CriteriaWheel";

/* "How we evaluate" on /services: the Industries page's circle, turned round.
 * There the hire is in the middle and the criteria describe it; here the
 * middle is the question we ask, and picking a point on the ring changes it,
 * with what a strong answer and a worrying one sound like beside it. It stays
 * a circle on a phone, with one-word labels.
 *
 * All seven sets of answers are in the markup, each with its question. */
export type EvalPoint = { t: string; s: string; q: string; strong: string; worry: string; icon: Criterion["icon"] };

export default function EvalWheel({ items, children }: { items: EvalPoint[]; children: React.ReactNode }) {
  const [on, setOn] = useState(0);
  const [used, setUsed] = useState(false);
  const angle = (i: number) => (i / items.length) * 360;
  return (
    <div className="svx-ev">
      <div className="svx-ev-txt">{children}</div>

      <div className={`svx-ev-ring${used ? " used" : ""}`} role="group" aria-label="Seven points we interview on">
        <span className="svx-ev-line" aria-hidden="true" />
        <span className="svx-ev-hand" aria-hidden="true" style={{ transform: `rotate(${angle(on)}deg)` }} />
        <div className="svx-ev-mid" aria-live="polite">
          <span key={on}><i>We ask</i><b>&ldquo;{items[on].q}&rdquo;</b></span>
        </div>
        {items.map((x, i) => {
          const a = (angle(i) * Math.PI) / 180;
          return (
            <button type="button" key={x.t} aria-pressed={i === on} onClick={() => { setOn(i); setUsed(true); }} style={{ "--x": Math.sin(a).toFixed(4), "--y": (-Math.cos(a)).toFixed(4), "--i": i } as CSSProperties}>
              <span className="svx-ev-dot"><CriterionIcon name={x.icon} /></span>
              <span className={`svx-ev-name${Math.cos(a) > 0.3 ? " up" : ""}`}><span className="wide">{x.t}</span><span className="slim">{x.s}</span></span>
            </button>
          );
        })}
      </div>

      <div className="svx-ev-ans gs">
        {items.map((x, i) => (
          <div key={x.t} className={i === on ? "on" : undefined} inert={i !== on}>
            <h3 className="svx-ev-sr">{x.t}: {x.q}</h3>
            <p className="yes"><b>A strong answer</b>{x.strong}</p>
            <p><b>What worries us</b>{x.worry}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
