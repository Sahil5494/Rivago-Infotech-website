import Link from "next/link";
import type { Metadata } from "next";
import { routes, offices, servedMarkets, sentenceList, marketsSentence, industryHref } from "@/lib/routes";
import { practices, writtenGuarantees } from "./data";
import { sectorExtras, sectorBlurb } from "./sector-data";
import { JOBS, regionOf } from "@/app/view-jobs/jobs-data";
import LogoMarquee from "@/components/LogoMarquee";
import IndustrySlider from "@/components/IndustrySlider";
import Faq, { type FaqItem } from "@/components/Faq";
import { ogBase } from "@/lib/og";

/* The index of the ten sector pages. It used to explain every practice in
 * full, a tall section each; those now have pages of their own, so this one
 * helps a reader find theirs, then says what is the same in every search and
 * what changes. Each card keeps its practice's #id, so old
 * /industries#<id> links still land. */

const title = "Industries — Rivago Infotech";
const description = "Ten industries, from technology and healthcare to legal and finance. See the roles we recruit, how we evaluate, and what changes from one industry to the next.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://rivagoinfotech.com/industries" },
  openGraph: { ...ogBase, title, description, url: "https://rivagoinfotech.com/industries" },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://rivagoinfotech.com/" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://rivagoinfotech.com/industries" },
  ],
};

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const openRoles = (id: string) => {
  const depts = sectorExtras[id]?.jobDepts ?? [];
  return JOBS.filter((j) => depts.includes(j.dept)).length;
};

/* The part that is the same everywhere: the seven things the firm looks for,
   as it listed them (22 December 2026), grouped by the question they answer.
   How a search runs is on About and on each sector page. */
const criteria: { q: string; items: [string, string][] }[] = [
  {
    q: "Can they do the job?",
    items: [
      ["Technical competency", "The skills the role needs, checked against a scorecard agreed with you."],
      ["Industry experience", "Time spent in your sector, or one close to it."],
      ["Business understanding", "How their work affects customers, cost and revenue."],
    ],
  },
  {
    q: "Have they grown?",
    items: [
      ["Career progression", "What they took on in each role, and why they moved."],
      ["Leadership capability", "How they\u2019ve led people or projects, where the role calls for it."],
    ],
  },
  {
    q: "Will they work well with you?",
    items: [
      ["Communication skills", "How clearly they explain their work and decisions."],
      ["Organisational fit", "How they like to work, and how your team works."],
    ],
  },
];

/* The part that is not. Each line restates that practice's own copy in
   ./data.ts or its sector page. Finance, supply and people have no row until
   the firm says what it checks differently there; aerospace waits on the
   security-clearance question. */
const differences: { id: string; what: string; why: string }[] = [
  { id: "technology", what: "What they\u2019ve built and owned", why: "A CV lists tools. It doesn\u2019t say who ran them in production." },
  { id: "healthcare", what: "Licences and credentials", why: "They shape the timeline as much as the search does, so we raise them at the brief, not at the offer." },
  { id: "legal", what: "Confidentiality", why: "Some searches run before the person in the seat knows about them." },
  { id: "sales", what: "Whether they beat the number", why: "Plenty of r\u00e9sum\u00e9s say \u201c100% to plan\u201d. We ask what the plan was." },
];

const MARKET_NAME: Record<string, string> = { US: "the United States", Canada: "Canada", UAE: "the UAE", India: "India" };
const jobMarkets = sentenceList([...new Set(JOBS.map((j) => regionOf(j.c)))].map((m) => MARKET_NAME[m] || m));

const faq: FaqItem[] = [
  { q: "What if my industry isn\u2019t listed?", a: "Send us the brief anyway. If it is a search we can run well, a partner takes it on. If it isn\u2019t, you will hear that on the first call." },
  { q: "Which countries do you cover?", a: `We recruit into ${marketsSentence()}. The roles open on our job board today are in ${jobMarkets}.` },
  { q: "Do you hire for contract roles as well as permanent ones?", a: "Yes: contract, contract-to-hire and direct hire, in every industry on our job board. Every listing says which it is." },
  { q: "How do I start a search?", a: "Submit a brief from this page. A partner who recruits in your industry reads it and replies within one business day." },
  { q: "I\u2019m looking for a job. Where do I go?", a: "Open your industry above to see its live roles, then send us your CV from the Search Jobs page and tell us which role it is. There is no charge to candidates." },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function IndustriesPage() {
  const nameOf = (id: string) => practices.find((p) => p.id === id)?.navLabel ?? id;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* HERO */}
      <header className="page-hero inv">
        <div className="page-hero-inner">
          <div className="crumbs"><Link href={routes.home}>Home</Link><span className="crumbs-sep">/</span><span>Industries</span></div>
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>Industries</div>
          <h1 className="gs">Specialist partners,<br />aligned to the <em>sector you hire in.</em></h1>
          <p className="lead gs" style={{ marginTop: 24 }}>Every brief goes to a partner who recruits in that sector, not to whoever is free. They know the titles, the org shapes and the people who never apply through a portal.</p>
          <div className="sec-hero-btns gs">
            <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
            <Link className="btn btn-ghost" href={routes.viewJobs}>See open roles</Link>
          </div>
          {/* All four are counted from the data on this site. */}
          <div className="page-hero-meta sec-meta gs">
            <div className="page-hero-meta-row"><span>Industries</span><strong>{practices.length}</strong></div>
            <div className="page-hero-meta-row"><span>Open roles</span><strong>{JOBS.length}</strong></div>
            <div className="page-hero-meta-row"><span>Markets</span><strong>{servedMarkets.length}</strong></div>
            <div className="page-hero-meta-row"><span>Offices</span><strong>{offices.length}</strong></div>
          </div>
        </div>
      </header>

      {/* CLIENT MARKS */}
      <section className="sec-logos ind-logos">
        <h2 className="ind-logos-h gs">Trusted by businesses <em>across our markets.</em></h2>
        <LogoMarquee />
      </section>

      {/* THE INDUSTRIES WE COVER — a directory; the detail is on each page.
          Four in view, sliding; on phones all ten are one compact list. */}
      <section className="section lt ind-cover">
        <div className="wrap">
          <IndustrySlider
            items={practices.map((p) => ({ id: p.id, name: p.navLabel, blurb: sectorBlurb[p.id], href: industryHref(p.id), open: openRoles(p.id) }))}
          >
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>Find yours</div>
            <h2 className="section-h2 gs sec-h">The industries <em>we cover.</em></h2>
          </IndustrySlider>
        </div>
      </section>

      {/* HOW WE EVALUATE — what stays the same. */}
      <section className="section lt ind-eval">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What stays the same</div>
          <h2 className="section-h2 gs sec-h">How we <em>evaluate.</em></h2>
          <p className="ind-lede gs">We look for the same seven things, whichever industry you hire in.</p>
          <div className="ind-crit">
            {criteria.map((g) => (
              <div className="ind-crit-g gs" key={g.q}>
                <h3 className="ind-crit-q">{g.q}</h3>
                <dl>
                  {g.items.map(([t, d]) => (
                    <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT CHANGES BETWEEN INDUSTRIES */}
      <section className="section inv ind-diff">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What adapts</div>
          <h2 className="section-h2 gs ind-h-inv">What changes <em>between industries.</em></h2>
          <p className="ind-lede gs">We look for the same things everywhere. What we press hardest on depends on the work.</p>
          <ul className="ind-diffs">
            {differences.map((x) => (
              <li className="ind-diff-row gs" key={x.id}>
                <Link className="ind-diff-n" href={industryHref(x.id)}>{nameOf(x.id)}</Link>
                <h3 className="ind-diff-w">{x.what}</h3>
                <p className="ind-diff-y">{x.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHAT WE PUT IN WRITING */}
      <section className="section lt ind-written">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What we put in writing</div>
          <h2 className="section-h2 gs sec-h">Four things we commit to <em>on the first call.</em></h2>
          <div className="ind-gtee">
            {writtenGuarantees.map(([when, t, d]) => (
              <div className="ind-gtee-c gs" key={t}>
                <div className="ind-gtee-when">{when}</div>
                <h3 className="ind-gtee-t">{t}</h3>
                <p className="ind-gtee-d">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — about the firm across industries; each sector page has its own. */}
      <section className="faq-sec sj-faq sec-faq alt">
        <div className="sj-in sj-faq-grid">
          <div className="sj-faq-side">
            <div className="eyebrow ew-light gs">FAQ</div>
            <h2 className="section-h2 gs">Before you <em>send a brief.</em></h2>
            <p className="sj-faq-lede gs">Each industry&rsquo;s page answers its own questions too.</p>
            <div className="sj-faq-more gs">
              <span className="sj-faq-more-t">Have another question?</span>
              <span className="sj-faq-more-d">Email us at <a className="sj-faq-mail" href="mailto:questions@rivagoinfotech.com">questions@rivagoinfotech.com</a>.</span>
            </div>
          </div>
          <div className="sj-faq-list">
            <Faq items={faq} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="clients-cta gs inv">
        <h2>Which industry<br />are you <em>hiring into?</em></h2>
        <p>Tell us which one, and a partner who recruits in it replies within one business day.</p>
        <div className="ind-cta-btns">
          <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
          <Link className="btn btn-ghost" href={routes.resources}>Read our hiring guides</Link>
        </div>
      </section>
    </>
  );
}
