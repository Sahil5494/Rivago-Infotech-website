"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import IndustryIcon from "@/components/IndustryIcon";

/* "Who we hire": four groups beside one large photo, and picking a group
 * changes the photo. On a phone each group carries its own photo, so the
 * change is never off the screen. Every group is in the markup; without
 * script they are all open (@media (scripting: none) in globals.css). */
export type Team = { t: string; src: string; alt: string; pos?: string; list: { id: string; name: string; roles: string; href: string; open: number }[] };

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function WhoWeHire({ teams, start = 0 }: { teams: Team[]; start?: number }) {
  const [on, setOn] = useState(start);
  return (
    <div className="svx-hire gs">
      <div className="svx-hire-ph" aria-hidden="true">
        {teams.map((g, i) => <Image key={g.t} className={i === on ? "on" : undefined} src={g.src} alt="" fill sizes="(max-width: 900px) 1px, 620px" style={{ objectPosition: g.pos }} />)}
      </div>
      <div className="svx-hire-l">
        {teams.map((g, i) => (
          <div key={g.t} className={i === on ? "on" : undefined}>
            <h3>
              <button type="button" aria-expanded={i === on} aria-controls={`svx-hire-${i}`} onClick={() => setOn(i)}>
                <span>{g.t}<i>{g.list.map((x) => x.name).join(" \u00b7 ")}</i></span>
                <svg width="12" height="12" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
              </button>
            </h3>
            <div className="svx-hire-b" id={`svx-hire-${i}`}>
              <div>
                <span className="svx-hire-m"><Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 1px" style={{ objectPosition: g.pos }} /></span>
                <ul>
                  {g.list.map((x) => (
                    <li key={x.id}><Link href={x.href}>
                      <IndustryIcon name={x.id} />
                      <span><b>{x.name}</b><i>{x.roles}</i></span>
                      {x.open > 0 && <em>{x.open} open</em>}
                      <Arrow />
                    </Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
