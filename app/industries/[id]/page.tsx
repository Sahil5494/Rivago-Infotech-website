import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routes, industryHref, articleHref, servedMarkets, offices, sentenceList } from "@/lib/routes";
import { practices, spine } from "../data";
import { sectorExtras } from "../sector-data";
import { JOBS, placeLabel, regionOf } from "@/app/view-jobs/jobs-data";
import { articles } from "@/app/resources/data";
import { placements } from "@/lib/placements";
import LogoMarquee from "@/components/LogoMarquee";
import { testimonials } from "@/lib/testimonials";
import Faq, { type FaqItem } from "@/components/Faq";
import CriteriaWheel, { CriterionIcon } from "@/components/CriteriaWheel";
import RoleIcon from "@/components/RoleIcon";
import RoleOrbit from "@/components/RoleOrbit";
import { familyOf } from "@/lib/role-families";
import HiringTimeline from "@/components/HiringTimeline";
import StepStairs from "@/components/StepStairs";
import { ogBase } from "@/lib/og";
import { costAnswer, guaranteeAnswer } from "@/lib/terms";

/* One page per practice, built at compile time from the same data as the
 * /industries hub — the practice's own copy and roles, its live roles on
 * the job board, its placements, and the firm-wide process. Every figure on
 * the page (open roles, remote share, engagement mix, markets) is counted
 * from the board, and the FAQ answers are built from those counts and from
 * answers the site already gives elsewhere, so nothing is written for a
 * sector that the data does not show. An id that is not a practice is a 404.
 *
 * Running order: hero (with the practice's own figures), client marks,
 * roles (core first, then leadership), latest openings, placed candidates,
 * how a search runs, FAQ, closing brief CTA, and a slim row of links to
 * the other practices. A practice with `rich` content (technology so far)
 * runs longer: hero, marks, roles, problems with our answers, how we
 * evaluate, its own search stages, quote and placed people, FAQ, CTA. "What we put in writing" is not repeated here; it
 * stays on the hub. */
export const dynamicParams = false;

export function generateStaticParams() {
  return practices.map((p) => ({ id: p.id }));
}

const BASE = "https://rivagoinfotech.com";
const find = (id: string) => practices.find((p) => p.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = find(id);
  if (!p) return {};
  const title = sectorExtras[p.id]?.seo?.title ?? `${p.navLabel} recruitment · Rivago Infotech`;
  const description = sectorExtras[p.id]?.seo?.description ?? sectorExtras[p.id]?.lede ?? p.lede;
  const url = `${BASE}${industryHref(p.id)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...ogBase, title, description, url },
  };
}

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const posted = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
const boardLink = (q: [string, string][]) => `${routes.viewJobs}?${new URLSearchParams(q)}`;
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const MARKET_NAME: Record<string, string> = { US: "the United States", Canada: "Canada", UAE: "the UAE", India: "India" };

export default async function SectorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = find(id);
  if (!p) notFound();

  const extra = sectorExtras[p.id] ?? { jobDepts: [], core: [] };
  const jobs = JOBS.filter((j) => extra.jobDepts.includes(j.dept)).sort((a, b) => b.d.localeCompare(a.d));
  const latest = jobs.slice(0, 6);
  const allHref = boardLink(extra.jobDepts.map((d) => ["dept", d]));
  const others = practices.filter((o) => o.id !== p.id);
  const sector = p.navLabel.toLowerCase();
  const lede = extra.lede ?? p.lede;

  /* The practice's own figures, counted from the board. */
  const count = (f: (j: (typeof jobs)[number]) => boolean) => jobs.filter(f).length;
  const remote = count((j) => j.w === "Remote");
  const hybrid = count((j) => j.w === "Hybrid");
  const onsite = count((j) => j.w === "On-Site");
  const contract = count((j) => j.e === "Contract");
  const c2h = count((j) => j.e === "Contract-to-hire");
  const direct = count((j) => j.e === "Direct hire");
  const markets = [...new Set(jobs.map((j) => regionOf(j.c)))];

  /* Placed people: the full-time hires and the ones the firm chose first, then
     everyone else on its list whose role we know. */
  const named = extra.placed ?? [];
  const rank = (x: (typeof placements)[number]) => (x.fullTime ? -1 : named.includes(x.name) ? named.indexOf(x.name) : named.length);
  const people = named.length ? placements.filter((x) => x.role).sort((a, b) => rank(a) - rank(b)) : [];

  /* FAQ — each answer is a count from the board or an answer the site
     already gives (Search Jobs FAQ, the brief form's reply time). */
  const generalFaq: FaqItem[] = [
    {
      q: `What ${sector} roles do you recruit for?`,
      a: extra.core.length
        ? `Most of our ${sector} hiring falls into these families: ${extra.core.join("; ")}. We also run leadership searches: ${p.roles.join("; ")}.`
        : `Leadership and senior specialist searches: ${p.roles.join("; ")}. Send us a brief for anything else in the sector and we will tell you plainly whether it is a search we can run well.`,
    },
    ...(jobs.length
      ? [
          {
            q: "Do you place contract, contract-to-hire and permanent roles?",
            a: `All three. Of the ${plural(jobs.length, `open ${sector} role`)} on our job board today, ${contract} are contract, ${c2h} contract-to-hire and ${direct} direct hire (on the client\u2019s payroll from day one). Every listing says which.`,
          },
          {
            q: "Are the roles remote?",
            a: `Many are. Of the ${jobs.length} open today, ${remote} are remote, ${hybrid} hybrid and ${onsite} on-site. You can filter the job board by work style.`,
          },
          {
            q: "Where are the roles based?",
            a: `${sentenceList(markets.map((m) => MARKET_NAME[m] || m)).replace(/^the/, "The")}. Search the job board by city, region or country, or filter by market.`,
          },
        ]
      : []),
    {
      q: `How do I start a search in ${sector}?`,
      a: `Submit a brief from this page. A partner in our ${sector} practice reads it and replies within one business day.`,
    },
    {
      q: "I\u2019m a candidate. How do I apply?",
      a: jobs.length
        ? "Find the role on the job board, then send us your CV from the Search Jobs page and tell us which role it is. There is no charge to apply, to be represented or to be placed \u2014 our fee is paid by the hiring company."
        : "Send us your CV from the Search Jobs page and tell us the kind of role you want. There is no charge to apply, to be represented or to be placed \u2014 our fee is paid by the hiring company.",
    },
    {
      q: "Do you sponsor visas or work permits?",
      a: "No. Rivago does not sponsor visas or work permits, so candidates need current authorisation to work in the country where the role is based.",
    },
  ];

  /* A full page's FAQ is what a company asks before it signs: the sector's own
     questions (sector-data), then the terms, which repeat the home page and
     the service pages. Applying and visas are answered on Search Jobs. */
  const faq: FaqItem[] = extra.rich
    ? [
        ...extra.rich.faq,
        { q: "Who employs the contractors and handles compliance?", a: "We do. We hold the contract with each contractor we place, and run their payroll, tax and worker classification. If you may want to keep someone permanently, those terms are agreed before the contract starts." },
        { q: "What does it cost?", a: costAnswer },
        { q: "What happens if a hire doesn\u2019t work out?", a: guaranteeAnswer },
      ]
    : generalFaq;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${BASE}${routes.industries}` },
      { "@type": "ListItem", position: 3, name: p.navLabel, item: `${BASE}${industryHref(p.id)}` },
    ],
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${p.navLabel} recruitment`,
    serviceType: "Recruitment and staffing",
    description: lede,
    provider: { "@id": `${BASE}/#organization` },
    areaServed: servedMarkets.map((m) => ({ "@type": "Country", name: m === "UAE" ? "United Arab Emirates" : m })),
    url: `${BASE}${industryHref(p.id)}`,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  /* Bands alternate light/dark. With no openings and no placements between
     them, roles and the timeline would both be white, so the lower half
     shifts to the pale ground. */
  const thin = latest.length === 0 && people.length === 0;
  const rich = extra.rich;

  /* Each board job counted once, in its family; a card opens the board on
     that family, so its count and the list agree. */
  const families = [...new Set(jobs.map(familyOf))]
    .filter((f) => f !== undefined)
    .map((f) => ({ ...f, n: count((j) => familyOf(j) === f) }))
    .sort((x, y) => y.n - x.n || x.t.localeCompare(y.t));

  const familiesSection = (
    <>
      {/* ── ROLES, for a rich page ── families counted from the board. */}
      <section className="section lt sec-roles sec-gap">
        <div className="wrap">
          <div className="ind-row-head">
            <div>
              <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What we recruit</div>
              <h2 className="section-h2 gs sec-h">Who we <em>hire for you.</em></h2>
            </div>
            <Link className="ind-row-all gs" href={allHref}>See all {jobs.length} open roles <Arrow /></Link>
          </div>
          <ul className={`sec-fams${families.length % 4 ? " three" : ""}`}>
            {families.map((f) => (
              <li className="gs" key={f.id}>
                <Link className="ind-c" href={boardLink([["fam", f.id]])}>
                  <span className="ind-c-i"><RoleIcon name={f.id} /></span>
                  <h3 className="ind-c-t">{f.t}</h3>
                  <p className="ind-c-d">{f.eg}</p>
                  <span className="ind-c-go">{plural(f.n, "open role")} <Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="sec-fam-lead gs"><b>We also run leadership searches:</b> {sentenceList(rich?.leadership ?? [])}.</p>
        </div>
      </section>
    </>
  );
  const problemsSection = (
    <>
      {/* ── PROBLEMS AND ANSWERS ── one panel, read across: what goes wrong on
          the white side, what the firm does on the green side. Then why
          Rivago, as one card. */}
      <section className="section lt probs sec-gap">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>Common problems</div>
          <h2 className="section-h2 gs sec-h">Where {sector} hiring goes wrong, <em>and what we do.</em></h2>
          <p className="ind-lede gs">{rich?.hardLede}</p>
          <div className="why-panel gs">
            <div className="why-heads" aria-hidden="true"><span>What goes wrong</span><span>What we do</span></div>
            <ul className="why-rows">
              {rich?.hard.map((c, k) => {
                const a = c.article ? articles.find((x) => x.id === c.article) : undefined;
                const ans = rich.answers[k];
                return (
                  <li className="why-row" key={c.t}>
                    <div className="why-bad">
                      <span className="why-l">What goes wrong</span>
                      <h3>{c.t}</h3>
                      <p>{c.d}</p>
                      {a && <Link className="why-g" href={articleHref(a.id)} aria-label={`Read the guide: ${a.title}`}>Read the guide <Arrow /></Link>}
                    </div>
                    <div className="why-good">
                      <span className="why-l">What we do</span>
                      <span className="why-go" aria-hidden="true"><Arrow /></span>
                      <h4>{ans.t}</h4>
                      <p>{ans.d}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          {rich && (
            <div className="why-sum gs" id="why-rivago">
              <div>
                <p className="why-sum-l">Why Rivago</p>
                <h3>{rich.why.t}</h3>
                <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
              </div>
              <ul>
                {rich.why.points.map(([t, d]) => (
                  <li key={t}>
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.4" /><path d="M7 11.3l2.7 2.7L15 8.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <div><b>{t}</b><span>{d}</span></div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </>
  );
  const evaluateSection = rich && (
    <>
      {/* ── HOW WE EVALUATE ── the Industries page's circle, in this
          sector's words. */}
      <section className="section lt ind-eval sec-eval sec-gap" id="how-we-evaluate">
        <div className="wrap ind-eval-in">
          <div className="ind-eval-txt">
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>How we evaluate</div>
            <h2 className="section-h2 gs sec-h">How we evaluate <em>{rich.evaluate.title}</em></h2>
            {rich.evaluate.lede.map((t) => <p className="ind-lede gs" key={t}>{t}</p>)}
            <a className="ind-eval-go gs" href="#how-a-search-runs">See how a search runs <span aria-hidden="true">&darr;</span></a>
          </div>
          <CriteriaWheel items={rich.evaluate.items} centre={rich.evaluate.centre} />
        </div>
      </section>
    </>
  );
  const rolesSection = (
    <>
      {/* ── ROLES ── core roles first (where the volume is), then
          leadership. */}
      <section className="section lt sec-roles">
        <div className="wrap">
          <div className="eyebrow ew-light gs" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>What we recruit</div>
          <h2 className="section-h2 gs sec-h">Roles in this <em>practice.</em></h2>
          <div className={`sec-roles-grid${extra.core.length ? "" : " one"}`}>
            {extra.core.length > 0 && (
              <div className="sec-roles-col gs">
                <h3 className="sec-roles-l">Core roles we fill</h3>
                <ul className="sec-roles-list">{extra.core.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            )}
            <div className="sec-roles-col gs">
              <h3 className="sec-roles-l">Leadership</h3>
              <ul className="sec-roles-list">{p.roles.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
  const openingsSection = (
    <>
      {/* ── LATEST OPENINGS ── Search Jobs' card. Left out where the
          board has none. */}
      {latest.length > 0 && (
        <section className="sj-open sec-open">
          <div className="sj-in">
            <div className="sj-open-top">
              <div>
                <div className="eyb">Open now</div>
                <h2>Latest {sector} <em>openings.</em></h2>
                <p className="lede">{plural(jobs.length, "open role")} in this practice. Below, the newest.</p>
              </div>
              <Link className="sj-open-all" href={allHref}>See all {jobs.length} <Arrow /></Link>
            </div>
            <ul className="sj-jobs">
              {latest.map((j) => (
                <li key={`${j.t}|${j.c}`}>
                  <Link className="sj-job" href={boardLink([["q", j.t], ["l", j.c.split(",")[0]]])}>
                    {/* Every card on a sector page is in that sector, so the
                        top line carries the work style instead, and "View
                        details" says where it actually goes. */}
                    <span className="sj-job-dept">{j.w}</span>
                    <h3 className="sj-job-t">{j.t}</h3>
                    <span className="sj-job-meta">{placeLabel(j.c)} · Posted {posted(j.d)}</span>
                    <span className="sj-job-foot"><span>{j.e}</span>{j.p && <span className="sj-job-pay">{j.p}</span>}<span className="sj-job-go">View on job board <Arrow /></span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
  const quote = testimonials.find((t) => (rich?.quoteFrom ? t.badge.startsWith(rich.quoteFrom) : t.role.split(" ")[0].toLowerCase() === sector));
  const placedSection = (
    <>
      {/* ── PROOF ── a client's words, then everyone placed, sliding past in
          two rows. Real placements from lib/placements.ts; the firm confirmed
          on 27 December 2026 that they can be named. */}
      {(people.length > 0 || (rich && quote)) && (
        <section className="section flow inv" id="placed">
          <div className="wrap">
            {quote && <figure className="flow-q gs">
                <svg width="52" height="40" viewBox="0 0 44 34" fill="currentColor" aria-hidden="true"><path d="M0 34V20.4C0 8.6 6 1.8 17.4 0l1.8 5C13 6.8 10 10.4 9.6 16H18v18H0zm25 0V20.4C25 8.6 31 1.8 42.4 0l1.6 5c-6.2 1.8-9.2 5.4-9.6 11H43v18H25z" /></svg>
                <blockquote>{quote.quote.replaceAll("'", "\u2019")}</blockquote>
                <figcaption><b>{quote.name}</b>{quote.role}</figcaption>
              </figure>}
          </div>
          {people.length > 0 && <div className="flow-r gs">
            <h2>{people.length} people we&rsquo;ve placed <em>across the US and Canada.</em></h2>
            {[0, 1].map((r) => (
              <div className={`flow-row r${r}`} key={r}>
                {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 || undefined}>{people.filter((_, k) => k % 2 === r).map((x) => <li key={x.name}><b>{x.role}</b><span>{x.name}{x.country && <i>{x.country}</i>}<i>{x.fullTime ? "Full-time" : "Contract"}</i></span></li>)}</ul>)}
              </div>
            ))}
          </div>}
        </section>
      )}
    </>
  );
  const spineSection = rich ? (
    <>
      {/* ── HOW A SEARCH RUNS ── the sector's own steps, as a staircase, with
          what the client does at each one. */}
      <section className="section lt sec-spine alt sec-gap" id="how-a-search-runs">
        <div className="wrap">
          <StepStairs steps={rich.steps}>
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>How a search runs</div>
            <h2 className="section-h2 gs sec-h">How we run a <em>{sector} search.</em></h2>
            <p className="ind-lede gs">{rich.stepsLede}</p>
          </StepStairs>
        </div>
      </section>
    </>
  ) : (
    <>
      {/* ── HOW A SEARCH RUNS ── the firm-wide five stages. */}
      <section className={`section lt sec-spine${thin ? " alt" : ""}`} id="how-a-search-runs">
        <div className="wrap">
          <div className="eyebrow ew-light gs" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>How a search runs</div>
          <h2 className="section-h2 gs sec-h">The same five stages, <em>in every practice.</em></h2>
          <HiringTimeline steps={spine.map(([, t, d], k) => ({ n: String(k + 1), t, d }))} />
        </div>
      </section>
    </>
  );
  const waysSection = rich && (
    <>
      {/* ── WAYS TO HIRE ── the Industries page's row, in this sector's words. */}
      <section className="section lt ind-ways sec-ways sec-gap" id="ways-to-hire">
        <div className="wrap">
          <div className="ind-row-head">
            <div>
              <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>Ways to hire</div>
              <h2 className="section-h2 gs sec-h">Hire the way <em>the work needs.</em></h2>
            </div>
            <Link className="ind-row-all gs" href={routes.services}>All services <Arrow /></Link>
          </div>
          <ul className="ways-l">
            {rich.ways.map((w) => <li className="gs" key={w.t}><Link href={w.href}><span className="ways-i"><CriterionIcon name={w.icon} /></span><h3>{w.t}</h3><p>{w.d}</p><span className="ways-go">How it works <Arrow /></span></Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
  const faqSection = (
    <>
      {/* ── FAQ ── two columns like Search Jobs: heading on the left,
          questions on the right. */}
      <section className={`faq-sec sj-faq sec-faq${thin || rich ? " alt" : ""}${rich ? " sec-gap" : ""}`}>
        <div className="sj-in sj-faq-grid">
          <div className="sj-faq-side">
            <div className={`eyebrow ew-light gs${rich ? " ind-eyb" : ""}`}>{rich && <span className="eyebrow-dot"></span>}{p.navLabel} FAQ</div>
            <h2 className="section-h2 gs">Questions about <em>{sector} hiring.</em></h2>
            <p className="sj-faq-lede gs">{rich ? "What companies ask before they sign." : "For hiring teams and candidates alike."}</p>
            {rich && (
              <div className="sj-faq-more gs">
                <span className="sj-faq-more-t">Have another question?</span>
                <span className="sj-faq-more-d">Hiring or applying, email us at <a className="sj-faq-mail" href="mailto:questions@rivagoinfotech.com">questions@rivagoinfotech.com</a>.</span>
                <a className="sj-faq-btn" href="mailto:questions@rivagoinfotech.com">Send an email <Arrow /></a>
              </div>
            )}
          </div>
          <div className="sj-faq-list">
            <Faq items={faq} />
          </div>
        </div>
      </section>
    </>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ── HERO ── with the practice's own figures where the board has
          them; the firm's markets and offices where it does not. */}
      <header className={`page-hero inv${rich ? " hero-big" : ""}`}>
        <div className="page-hero-inner">
          <div className="crumbs">
            <Link href={routes.home}>Home</Link><span className="crumbs-sep">/</span>
            <Link href={routes.industries}>Industries</Link><span className="crumbs-sep">/</span>
            <span>{p.navLabel}</span>
          </div>
          <div className="eyebrow ew-light gs" style={{ marginBottom: 28, display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>{rich ? `${p.id === "technology" ? "IT & " : ""}${sector} staffing` : `Industries · ${p.navLabel}`}</div>
          <h1 className="gs">
            {extra.title ? (
              <>{extra.title.top}{rich ? " " : <br />}<em>{extra.title.em}</em></>
            ) : (
              <>
                {p.titleTop}<br />
                {"titleMid" in p && p.titleMid ? `${p.titleMid} ` : ""}
                <em>{p.titleEm}</em>
              </>
            )}
          </h1>
          <p className="lead gs" style={{ marginTop: 24 }}>{lede}</p>
          <div className="sec-hero-btns gs">
            <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
            {rich && people.length > 0 ? (
              <a className="btn btn-ghost" href="#placed">See who we&rsquo;ve placed</a>
            ) : jobs.length > 0 ? (
              <Link className="btn btn-ghost" href={allHref}>See {plural(jobs.length, "open role")}</Link>
            ) : (
              <Link className="btn btn-ghost" href={routes.industries}>All industries</Link>
            )}
          </div>
          {/* A rich page speaks to companies, so its figures are proof and
              terms; how many roles are open is on the role cards below. */}
          {rich && people.length > 0 ? (
            <div className="page-hero-meta sec-meta sec-facts gs">
              <div className="page-hero-meta-row"><span>People placed</span><strong>{people.length}</strong></div>
              <div className="page-hero-meta-row"><span>Where</span><strong>US &amp; Canada</strong></div>
              <div className="page-hero-meta-row"><span>How</span><strong>Contract &amp; full-time</strong></div>
              <div className="page-hero-meta-row"><span>Permanent hires</span><strong>90-day guarantee</strong></div>
            </div>
          ) : rich ? (
            <div className="page-hero-meta sec-meta sec-facts gs">
              <div className="page-hero-meta-row"><span>Open roles</span><strong>{jobs.length}</strong></div>
              <div className="page-hero-meta-row"><span>Where</span><strong>{markets.join(", ").replace(/, ([^,]*)$/, " & $1")}</strong></div>
              <div className="page-hero-meta-row"><span>How</span><strong>Contract &amp; full-time</strong></div>
              <div className="page-hero-meta-row"><span>Permanent hires</span><strong>90-day guarantee</strong></div>
            </div>
          ) : jobs.length > 0 ? (
            <div className="page-hero-meta sec-meta gs">
              <div className="page-hero-meta-row"><span>Open roles</span><strong>{jobs.length}</strong></div>
              <div className="page-hero-meta-row"><span>Remote</span><strong>{remote}</strong></div>
              <div className="page-hero-meta-row"><span>Contract &amp; C2H</span><strong>{contract + c2h}</strong></div>
              <div className="page-hero-meta-row"><span>Direct hire</span><strong>{direct}</strong></div>
            </div>
          ) : null}
          {rich ? null : jobs.length > 0 ? (
            <p className="sec-meta-note gs"><span className="sec-live-dot" aria-hidden="true" />Live from our job board</p>
          ) : (
            <div className="page-hero-meta sec-meta gs">
              <div className="page-hero-meta-row"><span>Markets</span><strong>{servedMarkets.length}</strong></div>
              <div className="page-hero-meta-row"><span>Offices</span><strong>{offices.length}</strong></div>
            </div>
          )}
        </div>
      </header>

      {/* ── CLIENT MARKS ── the approved strip shared with Home and About. */}
      <section className="sec-logos" aria-label="Trusted by teams including">
        <div className="clients-label">Trusted by teams including</div>
        <LogoMarquee />
      </section>

      {/* Running order. The longer sector page (rich) reads problem → answer
          → scope → method → proof → action; the others keep the shorter
          order. */}
      {rich ? (
        <>
          {familiesSection}
          {problemsSection}
          {evaluateSection}
          {spineSection}
          {placedSection}
          {waysSection}
          {faqSection}
        </>
      ) : (
        <>
          {rolesSection}
          {openingsSection}
          {placedSection}
          {spineSection}
          {faqSection}
        </>
      )}

      {/* ── CTA ── one message and one button, beside the page's roles. */}
      {rich ? (
        <section className="section close">
          <div className="wrap">
            <div className="close-card inv gs">
              <div className="close-txt">
                <h2>Tell us who <em>you need.</em></h2>
                <p>A short form is enough to start. The partner who reads it runs your search.</p>
                <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
                {jobs.length > 0 && <p className="close-seek">Looking for a job? <Link href={allHref}>See our open roles</Link></p>}
              </div>
              <RoleOrbit icons={rich.orbit} />
            </div>
          </div>
        </section>
      ) : (
        <section className="clients-cta gs inv">
          <h2>Hiring in <em>{sector}?</em></h2>
          <p>{`Send the brief. A partner in our ${sector} practice reads it and replies within one business day.`}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
            <Link className="btn btn-ghost" href={routes.industries}>All industries</Link>
          </div>
        </section>
      )}

      {/* ── OTHER PRACTICES ── a slim row above the footer, so the page
          ends on the call to action rather than on navigation. */}
      <nav className="sec-others" aria-label="Other practices">
        <div className="sec-others-in">
          <span className="sec-others-l">Other practices</span>
          <ul className="sec-others-list">
            {others.map((o) => (
              <li key={o.id}><Link href={industryHref(o.id)}>{o.navLabel}</Link></li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
