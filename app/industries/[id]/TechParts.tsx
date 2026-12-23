import Link from "next/link";
import RoleIcon from "@/components/RoleIcon";

/* The Technology page's own parts. It shares the site's colours, type and
 * spacing with /industries, but its pictures come from the reader's own work:
 * a review with its checks, a stack, a diff, a pipeline and a scorecard. The
 * other sectors should get their own pictures, not these. */

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Tick = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="currentColor" /><path d="M6.8 11.3l2.8 2.8 5.6-5.8" stroke="#030C05" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* What happens before a client meets an engineer, set as a review's checks.
   It describes the process; it is not a sample candidate. */
export function ReviewPanel({ checks, last }: { checks: { t: string; by: string }[]; last: { t: string; by: string } }) {
  return (
    <div className="tk-rev gs">
      <div className="tk-rev-top">
        <span className="tk-dots" aria-hidden="true"><i /><i /><i /></span>
        <h2>Before you meet an engineer</h2>
      </div>
      <ul>
        {checks.map((c, i) => (
          <li key={c.t} style={{ animationDelay: `${0.5 + i * 0.28}s` }}><Tick /><span>{c.t}</span><small>{c.by}</small></li>
        ))}
        <li className="you" style={{ animationDelay: `${0.5 + checks.length * 0.28}s` }}><i aria-hidden="true" /><span>{last.t}</span><small>{last.by}</small></li>
      </ul>
    </div>
  );
}

export type Layer = { id: string; t: string; eg: string; n: number; href: string };

/* The role families as a stack: product on top, cloud underneath, QA and
   security running through every layer. Placed by id in the stylesheet. */
export function StackMap({ layers }: { layers: Layer[] }) {
  const order = ["product", "frontend", "backend", "data", "ai", "cloud", "qa", "security"];
  return (
    <ul className="tk-stack gs">
      {[...layers].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)).map((l) => (
        <li className={`tk-l tk-${l.id}`} key={l.id}>
          <Link href={l.href}>
            <span className="tk-l-i"><RoleIcon name={l.id} /></span>
            <span className="tk-l-t"><b>{l.t}</b><span>{l.eg}</span></span>
            <span className="tk-l-n">{l.n} open <Arrow /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export type Change = { at: string; from: { t: string; d: string }; to: { t: string; d: string }; guide?: { href: string; label: string } };

/* Each problem and its answer as a change: the line removed, the line added. */
export function DiffPanel({ changes }: { changes: Change[] }) {
  return (
    <ul className="tk-diff gs">
      {changes.map((c) => (
        <li key={c.from.t}>
          <div className="tk-at"><span>{c.at}</span>{c.guide && <Link href={c.guide.href} aria-label={c.guide.label}>Read the guide <Arrow /></Link>}</div>
          <div className="tk-del"><i aria-hidden="true">&minus;</i><div><h3>{c.from.t}</h3><p>{c.from.d}</p></div></div>
          <div className="tk-add"><i aria-hidden="true">+</i><div><h4>{c.to.t}</h4><p>{c.to.d}</p></div></div>
        </li>
      ))}
    </ul>
  );
}

/* The search as a pipeline, left to right; downwards when narrow. */
export function Pipeline({ steps }: { steps: { t: string; d: string }[] }) {
  return (
    <ol className="tk-pipe gs">
      {steps.map((s, i) => (
        <li key={s.t}>
          <span className="tk-pipe-n">Stage {i + 1}</span>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function Scorecard({ rows }: { rows: { t: string; d: string }[] }) {
  return (
    <table className="tk-card gs">
      <thead><tr><th scope="col">What we score</th><th scope="col">How we judge it</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.t}><th scope="row">{r.t}</th><td>{r.d}</td></tr>)}</tbody>
    </table>
  );
}
