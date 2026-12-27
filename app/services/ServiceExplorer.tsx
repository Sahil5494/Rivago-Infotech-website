"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import RoleIcon from "@/components/RoleIcon";

/* "Explore each service": names on the left, one service open on the right.
 * Every panel is in the markup, so all seven can be read by a crawler; only
 * the open one is shown. */
export type Service = {
  t: string; d: string; icon: string; href: string;
  /** Its terms: whose payroll, what is billed, what happens if it fails. */
  who: string; pay: string; safe: string;
  good: string[];
  /** When another service is the better answer. */
  not: string;
};

export default function ServiceExplorer({ services }: { services: Service[] }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (on + step + services.length) % services.length;
    setOn(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="svx-ex">
      <div className="svx-ex-tabs" role="tablist" aria-label="Services" onKeyDown={move}>
        {services.map((s, i) => (
          <button type="button" role="tab" key={s.t} id={`svx-tab-${i}`} aria-controls={`svx-panel-${i}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1}
            ref={(el) => { tabs.current[i] = el; }} onClick={() => setOn(i)}>
            <RoleIcon name={s.icon} />{s.t}
          </button>
        ))}
      </div>
      <div className="svx-ex-panels">
        {services.map((s, i) => (
          <div className="svx-ex-p" role="tabpanel" key={s.t} id={`svx-panel-${i}`} aria-labelledby={`svx-tab-${i}`} hidden={i !== on}>
            <h3>{s.t}</h3>
            <p className="svx-ex-d">{s.d}</p>
            <dl>
              <div><dt>Whose payroll</dt><dd>{s.who}</dd></div>
              <div><dt>What you pay for</dt><dd>{s.pay}</dd></div>
              <div><dt>If it doesn&rsquo;t work out</dt><dd>{s.safe}</dd></div>
            </dl>
            <div className="svx-ex-w">
              <div><b>Choose it when</b><ul>{s.good.map((g) => <li key={g}>{g}</li>)}</ul></div>
              <div className="not"><b>Choose something else when</b><p>{s.not}</p></div>
            </div>
            <Link className="btn btn-prim" href={s.href}>See how it works
              <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
