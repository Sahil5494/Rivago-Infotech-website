"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/* "How we evaluate" on /industries: the seven criteria on a circle around the
 * hire. A circle because none of them comes first — so no numbers either.
 * On wide screens each label sits beside its point. Narrower, the circle is
 * kept as a picture and the labels become a list under it, with the same
 * icon on each row to tie the two together.
 *
 * It draws once, when it is scrolled to: the ring runs round from the top and
 * each point arrives as the line reaches it. The finished circle is the
 * resting state — .wait is added by script, so without script, or with
 * reduced motion, it is simply there. Nothing keeps moving afterwards.
 * Pointing at a criterion lights its point, and the other way round. */

export type Criterion = { t: string; d: string; icon: keyof typeof ICONS };

const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS = {
  checklist: <><rect x="4" y="3" width="14" height="16" rx="2" {...P} /><path d="M7 8l1.2 1.2L10.4 7M7 13.5l1.2 1.2 2.2-2.2M13 8.3h2.3M13 13.8h2.3" {...P} /></>,
  briefcase: <><rect x="3" y="7" width="16" height="11" rx="2" {...P} /><path d="M8 7V5.2A1.2 1.2 0 019.2 4h3.6A1.2 1.2 0 0114 5.2V7M3 12h16" {...P} /></>,
  chart: <path d="M3 18.5h16M6 15.5v-4M11 15.5v-7M16 15.5v-11" {...P} />,
  steps: <path d="M3 18h4v-4.5h4V9h4V4.5h4" {...P} />,
  flag: <path d="M6 19V3.5M6 4h10.5L14 7.7l2.5 3.8H6" {...P} />,
  speech: <><path d="M5 4h12a2 2 0 012 2v7a2 2 0 01-2 2h-6l-4 3.5V15H5a2 2 0 01-2-2V6a2 2 0 012-2z" {...P} /><path d="M7 8.2h8M7 11.2h5" {...P} /></>,
  pay: <><circle cx="11" cy="11" r="7.8" {...P} /><path d="M13.6 8.3c-.5-.9-1.5-1.3-2.6-1.3-1.5 0-2.6.7-2.6 1.9 0 2.7 5.4 1.3 5.4 4.1 0 1.2-1.2 2-2.8 2-1.3 0-2.4-.5-2.9-1.5M11 5.4V7M11 15v1.6" {...P} /></>,
  pool: <><circle cx="9.5" cy="9.5" r="6" {...P} /><path d="M14 14l4.5 4.5" {...P} /><circle cx="9.5" cy="8.2" r="1.6" {...P} /><path d="M6.7 12.6c.4-1.2 1.5-1.8 2.8-1.8s2.4.6 2.8 1.8" {...P} /></>,
  risk: <path d="M11 3.5l8 14.5H3l8-14.5zM11 9v4M11 15.4v.1" {...P} />,
  code: <path d="M7.5 6.5L3 11l4.5 4.5M14.5 6.5L19 11l-4.5 4.5M12.4 4.5l-2.8 13" {...P} />,
  license: <><rect x="2.8" y="5" width="16.4" height="12" rx="2" {...P} /><circle cx="8" cy="9.8" r="1.8" {...P} /><path d="M5.2 14.2c.4-1.4 1.5-2.1 2.8-2.1s2.4.7 2.8 2.1M13 9.3h3.6M13 12.4h3.6" {...P} /></>,
  overlap: <><circle cx="8" cy="11" r="5.2" {...P} /><circle cx="14" cy="11" r="5.2" {...P} /></>,
};

export const CriterionIcon = ({ name }: { name: keyof typeof ICONS }) => <svg width="24" height="24" viewBox="0 0 22 22" aria-hidden="true">{ICONS[name]}</svg>;

export default function CriteriaWheel({ items, centre }: { items: Criterion[]; centre: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    const ring = el?.querySelector(".cw-ring-line");
    if (!el || !ring || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("wait");
    /* The top margin counts "already scrolled past" as seen, so a jump down
       the page cannot leave it undrawn. */
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.replace("wait", "draw");
      io.disconnect();
    }, { rootMargin: "100000px 0px -30% 0px" });
    io.observe(ring);
    return () => { io.disconnect(); el.classList.remove("wait"); };
  }, []);

  const point = (i: number) => ({ onPointerEnter: () => setOn(i), onPointerLeave: () => setOn(null) });

  /* Clockwise from the top. Rounded so server and browser print the same. */
  const at = (i: number) => {
    const a = (i / items.length) * 2 * Math.PI;
    return { "--x": Math.sin(a).toFixed(4), "--y": (-Math.cos(a)).toFixed(4), "--i": i } as CSSProperties;
  };
  const side = (i: number) => {
    if (i === 0) return "top";
    const low = -Math.cos((i / items.length) * 2 * Math.PI) > 0.7 ? " low" : "";
    return (i < items.length / 2 ? "right" : "left") + low;
  };
  return (
    <div className="cw" ref={ref}>
      <div className="cw-ring" aria-hidden="true">
        <svg className="cw-ring-line" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" pathLength="1" /></svg>
        <span className="cw-mid">{centre}</span>
        {items.map((c, i) => <span className={`cw-node${on === i ? " on" : ""}`} style={at(i)} key={c.t} {...point(i)}><CriterionIcon name={c.icon} /></span>)}
      </div>
      <ul className="cw-list">
        {items.map((c, i) => (
          <li className={`cw-l ${side(i)}${on === i ? " on" : ""}`} style={at(i)} key={c.t} {...point(i)}>
            <span className="cw-l-i"><CriterionIcon name={c.icon} /></span>
            <div>
              <h3 className="cw-t">{c.t}</h3>
              <p className="cw-d">{c.d}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
