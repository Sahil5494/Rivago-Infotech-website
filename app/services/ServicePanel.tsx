"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import RoleIcon from "@/components/RoleIcon";

/* The services panel. No column is marked out until the visitor says what they
 * need: the hero's three choices are links (#for-good and so on), and the
 * services that match the one they picked turn green. On a phone each service
 * is a row that opens, and the first match is the one already open.
 *
 * Everything is in the markup. The rows only fold where script can open them
 * again (@media (scripting: enabled) in globals.css). */
export type Service = { id?: string; t: string; d: string; href: string; for: string; facts: readonly string[] };
export type Special = { t: string; d: string; icon: string; href: string; for: string };

const onHash = (f: () => void) => { window.addEventListener("hashchange", f); return () => window.removeEventListener("hashchange", f); };

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function ServicePanel({ services, labels, specials }: { services: Service[]; labels: readonly string[]; specials: Special[] }) {
  const pick = useSyncExternalStore(onHash, () => window.location.hash.slice(1), () => "");
  const first = Math.max(0, services.findIndex((s) => s.for === pick));
  /* What the visitor has opened or closed, kept until they pick again. */
  const [own, setOwn] = useState<{ pick: string; open: Record<number, boolean> }>({ pick: "", open: {} });
  const open = own.pick === pick ? own.open : {};
  const isOpen = (i: number) => open[i] ?? i === first;

  /* The browser goes to the picked service before its row opens and the one
     above it closes, and the line above the panel arrives, so it has to be found again. */
  const line = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!pick || !services.some((s) => s.id === pick)) return;
    const phone = window.matchMedia("(max-width: 640px)").matches;
    (phone ? document.getElementById(pick) : line.current)?.scrollIntoView();
  }, [pick, services]);

  /* The specialist services are at the foot of the panel, often off the screen,
     so a match there is named above the panel, or on a phone under the row that
     opens. */
  const also = services.some((s) => s.for === pick) ? specials.filter((s) => s.for === pick) : [];
  const alsoLine = also.map((s) => <p className="svx-also" key={s.t}>Also a match: <Link href={s.href}>{s.t} <Arrow /></Link></p>);

  return (
    <>
    <div className="svx-also-top" ref={line}>{alsoLine}</div>
    <div className="svx-panel gs">
      <ul className={own.pick === pick && Object.keys(own.open).length ? "svx-cols used" : "svx-cols"}>
        {services.map((x, i) => (
          <li key={x.t} id={x.id} className={[x.for === pick && "pick", isOpen(i) && "open"].filter(Boolean).join(" ") || undefined}>
            <div className="svx-col">
              <div className="svx-col-top">
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <button type="button" aria-expanded={isOpen(i)} aria-controls={`svx-more-${i}`} aria-label={`${x.t}: details`} onClick={() => setOwn({ pick, open: { ...open, [i]: !isOpen(i) } })}>
                  <svg width="12" height="12" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
                </button>
              </div>
              <div className="svx-more" id={`svx-more-${i}`}>
                <div>
                  {x.facts.map((f, k) => <span className="svx-fact" key={labels[k]}><i>{labels[k]}</i><b>{f}</b></span>)}
                  <Link className="svx-cols-go" href={x.href}><span>See how it works<span className="svx-ev-sr">: {x.t}</span></span><Arrow /></Link>
                </div>
              </div>
            </div>
            {i === first && <div className="svx-also-row">{alsoLine}</div>}
          </li>
        ))}
      </ul>
      <div className="svx-spec" id="help-with-hiring">
        <p>Need something more specialized?</p>
        <ul>{specials.map((s) => <li key={s.t}><Link className={s.for === pick ? "pick" : undefined} href={s.href}><RoleIcon name={s.icon} /><span><b>{s.t}</b><i>{s.d}</i></span></Link></li>)}</ul>
      </div>
    </div>
    </>
  );
}
