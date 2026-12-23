import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routes, industryHref, articleHref, servedMarkets, offices, sentenceList } from "@/lib/routes";
import { practices, spine } from "../data";
import { sectorExtras } from "../sector-data";
import { JOBS, placeLabel, regionOf } from "@/app/view-jobs/jobs-data";
import { articles } from "@/app/resources/data";
import { placements, initials } from "@/lib/placements";
import { familyOf, type RoleFamily } from "@/lib/role-families";
import type { CSSProperties } from "react";
import ClientQuotes from "@/components/ClientQuotes";
import CriteriaWheel from "@/components/CriteriaWheel";
import FlipCards from "@/components/FlipCards";
import IndustrySlider from "@/components/IndustrySlider";
import LogoMarquee from "@/components/LogoMarquee";
import RoleIcon from "@/components/RoleIcon";
import Faq, { type FaqItem } from "@/components/Faq";
import HiringTimeline from "@/components/HiringTimeline";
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
 * roles (core first, then leadership), latest openings,
 * how a search runs, FAQ, closing brief CTA, and a slim row of links to
 * the other practices. A practice with `rich` content (technology so far)
 * is laid out as /industries is, part for part: role strip in the hero,
 * marks, role slider, the seven criteria, flip cards, search stages, placed
 * people, client quotes, three openings, FAQ, CTA. */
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
  const title = `${p.navLabel} recruitment · Rivago Infotech`;
  const description = sectorExtras[p.id]?.lede ?? p.lede;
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
  const latest = jobs.slice(0, extra.rich ? 3 : 6);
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

  /* Placed people: the ones chosen for this page, in its order. The total is
     everyone on the firm's list whose role we know. */
  const placed = (extra.placed ?? [])
    .map((n) => placements.find((x) => x.name === n))
    .filter((x): x is (typeof placements)[number] => Boolean(x));
  const placedTotal = placements.filter((x) => x.role).length;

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

  /* Sectors with a full page have already shown their roles and counts by the
     time they reach the FAQ, so theirs answers what a company asks before it
     signs: the sector's own questions (sector-data), then the terms. Those
     repeat the home page and the service pages: change them there and here
     together. Applying and visas are answered on Search Jobs. */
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
  const thin = latest.length === 0 && placed.length === 0;
  const rich = extra.rich;

  /* The rich page is /industries' sibling: the same parts in the same order,
     with this sector's content. Change a part's look there and it changes
     here. */
  const families = [...new Set(jobs.map(familyOf))]
    .filter((f): f is RoleFamily => Boolean(f))
    .map((f) => ({ ...f, n: jobs.filter((j) => familyOf(j) === f).length }))
    .sort((x, y) => y.n - x.n);

  const familiesSection = (
    <>
      {/* ── ROLES ── families counted from the board, each opening the board
          on exactly its own roles. */}
      <section className="section lt ind-cover">
        <div className="wrap">
          <IndustrySlider
            noun="roles"
            items={families.map((f) => ({ id: `role-${f.id}`, name: f.t, blurb: f.eg, open: f.n, icon: <RoleIcon name={f.id} />, href: boardLink([["fam", f.id]]) }))}
          >
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What we recruit</div>
            <h2 className="section-h2 gs sec-h">Who we <em>hire for you.</em></h2>
          </IndustrySlider>
          <p className="sec-lead gs"><b>We also run leadership searches:</b> {sentenceList(rich?.leadership ?? [])}.</p>
        </div>
      </section>
    </>
  );
  const evaluateSection = (
    <>
      {/* ── HOW WE EVALUATE ── the seven criteria, set for this sector. */}
      <section className="section lt ind-eval">
        <div className="wrap ind-eval-in">
          <div className="ind-eval-txt">
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>How we evaluate</div>
            <h2 className="section-h2 gs sec-h">The same seven, <em>set for {sector}.</em></h2>
            {rich?.evaluate.map((t) => <p className="ind-lede gs" key={t}>{t}</p>)}
            <a className="ind-eval-go gs" href="#goes-wrong">See where hiring goes wrong <span aria-hidden="true">&darr;</span></a>
          </div>
          <CriteriaWheel items={rich?.criteria ?? []} centre="Your next hire" />
        </div>
      </section>
    </>
  );
  const problemsSection = (
    <>
      {/* ── WHERE IT GOES WRONG ── the problem on the front, what the firm
          does about it on the back, with its own article. */}
      <section className="section inv ind-diff" id="goes-wrong">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What goes wrong</div>
          <h2 className="section-h2 gs ind-h-inv">Where {sector} hiring <em>goes wrong.</em></h2>
          <p className="ind-lede gs">{rich?.hardLede}</p>
          <FlipCards
            items={(rich?.hard ?? []).map((c, k) => {
              const a = articles.find((x) => x.id === c.article);
              return { t: c.t, icon: c.icon, line: c.d, bt: rich?.answers[k]?.t, d: rich?.answers[k]?.d ?? "", guide: a && { href: articleHref(a.id), label: `Read the guide: ${a.title}` } };
            })}
          />
        </div>
      </section>
    </>
  );
  const placedSection = (
    <>
      {/* ── PLACED ── the white sheet from /industries, holding people. */}
      {placed.length > 0 && (
        <section className="section lt ind-written" id="placed">
          <div className="wrap ind-gt-in">
            <div className="ind-gt-side">
              <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>Placed by Rivago</div>
              <h2 className="section-h2 gs sec-h">Engineers <em>we&rsquo;ve placed.</em></h2>
              <p className="ind-lede gs">Here are {placed.length} of the {placedTotal} {sector} people we&rsquo;ve placed, and the roles they took.</p>
            </div>
            <ul className="ind-gt sec-sheet gs">
              {placed.map((x) => (
                <li key={x.name}>
                  <span className="sec-sheet-av" aria-hidden="true">{initials(x.name)}</span>
                  <span><b>{x.name}</b>{x.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
  const quotesSection = (
    <>
      {/* ── CLIENT QUOTES ── this sector's first. */}
      <section className="section lt ind-quotes">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>Hiring manager stories</div>
          <h2 className="section-h2 gs sec-h">In their <em>own words.</em></h2>
          <p className="ind-lede gs">Real client feedback, shown by role and market rather than by name.</p>
          <div className="ind-quotes-c gs"><ClientQuotes first={p.navLabel} /></div>
          <div className="ind-quotes-cta gs">
            <p>Tell us who you need. A partner replies within one business day.</p>
            <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
          </div>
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
                {!rich && <div className="eyb">Open now</div>}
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
  const spineSection = (
    <>
      {/* ── HOW A SEARCH RUNS ── the firm-wide five stages. */}
      <section className={`section lt sec-spine${thin ? " alt" : ""}${rich ? " left" : ""}`}>
        <div className="wrap">
          {!rich && <div className="eyebrow ew-light gs" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>How a search runs</div>}
          {rich ? (
            <>
              {/* The firm's five stages, told as what happens for the client at
                  each one. Why we work this way is the Why Rivago section. */}
              <h2 className="section-h2 gs sec-h">How we run a <em>{sector} search.</em></h2>
              <HiringTimeline steps={rich.steps.map((st, k) => ({ n: String(k + 1), t: st.t, d: st.d }))} />
            </>
          ) : (
            <>
              <h2 className="section-h2 gs sec-h">The same five stages, <em>in every practice.</em></h2>
              <HiringTimeline steps={spine.map(([, t, d], k) => ({ n: String(k + 1), t, d }))} />
            </>
          )}
        </div>
      </section>
    </>
  );
  const faqSection = (
    <>
      {/* ── FAQ ── two columns like Search Jobs: heading on the left,
          questions on the right. */}
      <section className={`faq-sec sj-faq sec-faq${thin || rich ? " alt" : ""}`}>
        <div className="sj-in sj-faq-grid">
          <div className="sj-faq-side">
            {!rich && <div className="eyebrow ew-light gs">{p.navLabel} FAQ</div>}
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
      <header className="page-hero inv">
        <div className="page-hero-inner">
          <div className="crumbs">
            <Link href={routes.home}>Home</Link><span className="crumbs-sep">/</span>
            <Link href={routes.industries}>Industries</Link><span className="crumbs-sep">/</span>
            <span>{p.navLabel}</span>
          </div>
          <div className="eyebrow ew-light gs" style={{ marginBottom: 28, display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>Industries · {p.navLabel}</div>
          <h1 className="gs">
            {extra.title ? (
              <>{extra.title.top}<br /><em>{extra.title.em}</em></>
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
            {jobs.length > 0 ? (
              <Link className="btn btn-ghost" href={allHref}>See {plural(jobs.length, "open role")}</Link>
            ) : (
              <Link className="btn btn-ghost" href={routes.industries}>All industries</Link>
            )}
          </div>
          {rich ? null : jobs.length > 0 ? (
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
        {rich && (
          <nav className="ind-pick gs" aria-label={`${p.navLabel} roles`}>
            <ul style={{ "--n": families.length } as CSSProperties}>
              {families.map((f) => (
                <li key={f.id}><a href={`#role-${f.id}`}><RoleIcon name={f.id} /><span>{f.t}</span></a></li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* ── CLIENT MARKS ── the approved strip shared with Home and About. */}
      <section className={`sec-logos${rich ? " ind-logos" : ""}`} aria-label="Clients">
        {rich
          ? <h2 className="ind-logos-h gs">Trusted by businesses <em>across our markets.</em></h2>
          : <div className="clients-label">Trusted by teams including</div>}
        <LogoMarquee />
      </section>

      {/* Running order. The longer sector page (rich) reads problem → answer
          → scope → method → proof → action; the others keep the shorter
          order. */}
      {rich ? (
        <>
          {familiesSection}
          {evaluateSection}
          {problemsSection}
          {spineSection}
          {placedSection}
          {quotesSection}
          {openingsSection}
          {faqSection}
        </>
      ) : (
        <>
          {rolesSection}
          {openingsSection}
          {spineSection}
          {faqSection}
        </>
      )}

      {/* ── CTA ── */}
      <section className="clients-cta gs inv">
        {rich ? <h2>Tell us who <em>you need.</em></h2> : <h2>Hiring in <em>{sector}?</em></h2>}
        <p>
          {rich
            ? `A short form is enough to start. A ${sector} partner reads it and replies within one business day.`
            : `Send the brief. A partner in our ${sector} practice reads it and replies within one business day.`}
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
          {rich && jobs.length > 0
            ? <Link className="btn btn-ghost" href={allHref}>See open roles</Link>
            : <Link className="btn btn-ghost" href={routes.industries}>All industries</Link>}
        </div>
      </section>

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
