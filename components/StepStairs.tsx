import { CriterionIcon, type Criterion } from "./CriteriaWheel";

/* A search as a staircase: five steps, each taller and deeper in colour than
 * the last, up to the first day. The heading (children) sits in the space
 * over the low steps. What the client does runs level along the foot of all
 * five. Below 1000px the steps stack, and keep their colours. */

export type StairStep = { t: string; d: string; mark?: string; you: string; icon: Criterion["icon"] };

export default function StepStairs({ steps, children }: { steps: StairStep[]; children: React.ReactNode }) {
  return (
    <div className="stairs">
      <div className="stairs-head">{children}</div>
      <ol className="stairs-l">
        {steps.map((s, i) => (
          <li className={`stair s${i + 1} gs`} key={s.t}>
            <div className="stair-top" aria-hidden="true"><span className="stair-n">{i + 1}</span><CriterionIcon name={s.icon} /></div>
            <div className="stair-b">
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              {s.mark && <p className="stair-mark"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="currentColor" /><path d="M4.8 8.2l2.1 2.1 4.2-4.4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>{s.mark}</p>}
            </div>
            <div className="stair-you"><b>Your part</b><p>{s.you}</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
