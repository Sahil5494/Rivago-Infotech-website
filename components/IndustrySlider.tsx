"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import IndustryIcon from "./IndustryIcon";

/* "The industries we cover" on /industries: six cards in view, three over
 * three, turning a whole page every few seconds, round and round. Ten
 * industries make two pages; the second fills its last column with the first
 * two again, as the loop comes round. The cards run down each column. On
 * tablets two columns are in view, so there are three pages. On phones
 * the same markup is a compact list of all ten and nothing moves.
 *
 * The ring around the next arrow IS the timer: when its animation ends the
 * row moves on. So pausing the ring pauses the slider, and there is no second
 * clock to keep in step. It pauses under the pointer, while a card has
 * keyboard focus, off screen, and on the pause button; with reduced motion
 * there is no ring and nothing moves by itself.
 *
 * The first three columns are repeated after the last so the loop has no seam.
 * Once the row comes to rest on a repeat it jumps back to the original. */

export type IndustryCard = { id: string; name: string; blurb: string; href: string; open: number };

const ROWS = 2;
const REPEATS = 3 * ROWS;

const Arrow = ({ back }: { back?: boolean }) => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" style={back ? { transform: "rotate(180deg)" } : undefined}><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function IndustrySlider({ items, children }: { items: IndustryCard[]; children: React.ReactNode }) {
  const railRef = useRef<HTMLUListElement>(null);
  const target = useRef<number | null>(null);
  const [page, setPage] = useState({ at: 0, of: 2 });
  const [turn, setTurn] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  /* Columns, not cards: positions in the row are measured in columns. */
  const n = Math.ceil(items.length / ROWS);

  const step = useCallback(() => {
    const cards = railRef.current?.children;
    if (!cards || cards.length <= ROWS) return 1;
    return cards[ROWS].getBoundingClientRect().left - cards[0].getBoundingClientRect().left || 1;
  }, []);

  /* Columns in view, which is also how far one page turn goes. */
  const perPage = useCallback(() => Math.max(1, Math.round((railRef.current?.clientWidth ?? 0) / step())), [step]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let rest = 0;
    const count = () => {
      const per = perPage();
      const at = Math.floor((Math.round(el.scrollLeft / step()) % n) / per);
      const of = Math.ceil(n / per);
      setPage((was) => (was.at === at && was.of === of ? was : { at, of }));
    };
    const onScroll = () => {
      window.clearTimeout(rest);
      count();
      rest = window.setTimeout(() => {
        target.current = null;
        const s = step();
        if (Math.round(el.scrollLeft / s) >= n) el.scrollTo({ left: el.scrollLeft - n * s, behavior: "instant" });
      }, 140);
    };
    /* /industries#telecom has to bring that card into the row, and leave it there. */
    const toHash = () => {
      const i = items.findIndex((x) => `#${x.id}` === window.location.hash);
      if (i < 0) return;
      const per = perPage();
      el.scrollTo({ left: Math.floor(Math.floor(i / ROWS) / per) * per * step(), behavior: "instant" });
      setStopped(true);
    };
    const first = requestAnimationFrame(toHash);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const ro = new ResizeObserver(count);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", toHash);
    return () => {
      cancelAnimationFrame(first);
      window.clearTimeout(rest);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", toHash);
    };
  }, [items, n, step, perPage]);

  const go = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const s = step();
    let from = target.current ?? Math.round(el.scrollLeft / s);
    if (dir === 1 && from >= n) { el.scrollTo({ left: el.scrollLeft - n * s, behavior: "instant" }); from -= n; }
    if (dir === -1 && from <= 0) { el.scrollTo({ left: el.scrollLeft + n * s, behavior: "instant" }); from += n; }
    const per = perPage();
    /* Next page start, or the repeat of the first; or the page start before. */
    const to = dir === 1 ? Math.min(n, (Math.floor(from / per) + 1) * per) : Math.floor((from - 1) / per) * per;
    target.current = to;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: to * s, behavior: calm ? "instant" : "smooth" });
    setTurn((t) => t + 1);
  };

  const card = (x: IndustryCard, repeat: boolean) => (
    <li key={repeat ? `${x.id}-again` : x.id} id={repeat ? undefined : x.id} className={repeat ? "again" : undefined} aria-hidden={repeat || undefined}>
      <Link className="ind-c" href={x.href} tabIndex={repeat ? -1 : undefined}>
        <span className="ind-c-i"><IndustryIcon name={x.id} /></span>
        <h3 className="ind-c-t">{x.name}</h3>
        <p className="ind-c-d">{x.blurb}</p>
        <span className="ind-c-go">{x.open > 0 ? `${x.open} open role${x.open === 1 ? "" : "s"}` : "Explore"} <Arrow /></span>
      </Link>
    </li>
  );

  return (
    <div>
      <div className="ind-s-head">
        <div>{children}</div>
        <div className="ind-s-ctl" role="group" aria-label="Industry slider">
          <span className="ind-s-n" aria-hidden="true">{page.at + 1} / {page.of}</span>
          <button type="button" className="ind-s-btn ind-s-pause" onClick={() => setStopped((v) => !v)} aria-label={stopped ? "Start automatic sliding" : "Pause automatic sliding"}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">{stopped ? <path d="M3 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" />}</svg>
          </button>
          <button type="button" className="ind-s-btn" onClick={() => go(-1)} aria-label="Previous industries"><Arrow back /></button>
          <button type="button" className="ind-s-btn" onClick={() => go(1)} aria-label="Next industries">
            {!stopped && (
              <svg key={turn} className={`ind-s-ring${held || !seen ? " held" : ""}`} viewBox="0 0 46 46" aria-hidden="true">
                <circle cx="23" cy="23" r="22" pathLength="1" onAnimationEnd={() => go(1)} />
              </svg>
            )}
            <Arrow />
          </button>
        </div>
      </div>
      <ul
        className="ind-cards"
        ref={railRef}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        {items.map((x) => card(x, false))}
        {items.slice(0, REPEATS).map((x) => card(x, true))}
      </ul>
    </div>
  );
}
