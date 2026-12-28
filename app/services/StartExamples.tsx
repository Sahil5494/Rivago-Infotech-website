"use client";

import { useState } from "react";
import Link from "next/link";

/* The example in the "Where to start" card: one request, what we'd ask, and
 * where it could lead, for three kinds of client. All three are in the markup
 * and share one space, so the card keeps its height when they change. */
export type Example = { tab: string; says: string; asks: string[]; leads: [string, string, string][] };

export default function StartExamples({ examples }: { examples: Example[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="svx-story-x">
      <div className="svx-story-h">
        <p className="svx-story-l">For example</p>
        <div role="group" aria-label="Choose an example">
          {examples.map((x, i) => <button type="button" key={x.tab} aria-pressed={i === on} onClick={() => setOn(i)}>{x.tab}</button>)}
        </div>
      </div>
      <div className="svx-story-s">
        {examples.map((x, i) => (
          <div key={x.tab} className={i === on ? "on" : undefined} inert={i !== on}>
            <blockquote>&ldquo;{x.says}&rdquo;</blockquote>
            <p className="svx-story-l">What we&rsquo;d ask first</p>
            <ul className="ask">{x.asks.map((a) => <li key={a}>{a}</li>)}</ul>
            <p className="svx-story-l">Where it could lead</p>
            <ul className="out">
              {x.leads.map(([k, v, href]) => (
                <li key={k}><Link href={href}><span>{k}</span><b>{v}</b>
                  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
