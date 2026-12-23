import Link from "next/link";
import type { Metadata } from "next";
import { routes, offices, servedMarkets, sentenceList, marketsSentence, industryHref } from "@/lib/routes";
import { practices, writtenGuarantees } from "./data";
import { sectorExtras, sectorBlurb } from "./sector-data";
import { JOBS } from "@/app/view-jobs/jobs-data";
import LogoMarquee from "@/components/LogoMarquee";
import CriteriaWheel, { type Criterion } from "@/components/CriteriaWheel";
import FlipCards, { type FlipCard } from "@/components/FlipCards";
import IndustrySlider from "@/components/IndustrySlider";
import Faq, { type FaqItem } from "@/components/Faq";
import { ogBase } from "@/lib/og";
import { costAnswer, guaranteeAnswer } from "@/lib/terms";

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
   as it listed them (22 December 2026).
   How a search runs is on About and on each sector page. */
const criteria: Criterion[] = [
  { t: "Technical competency", d: "The skills the role needs, checked against a scorecard agreed with you.", icon: "checklist" },
  { t: "Industry experience", d: "Time spent in your sector, or one close to it.", icon: "briefcase" },
  { t: "Business understanding", d: "How their work affects customers, cost and revenue.", icon: "chart" },
  { t: "Career progression", d: "What they took on in each role, and why they moved.", icon: "steps" },
  { t: "Leadership capability", d: "How they\u2019ve led people or projects, where the role calls for it.", icon: "flag" },
  { t: "Communication skills", d: "How clearly they explain their work and decisions.", icon: "speech" },
  { t: "Organisational fit", d: "How they like to work, and how your team works.", icon: "overlap" },
];

/* The part that is not the same: four things that move with the industry.
   The examples restate what the site already says — the practices in
   ./data.ts, the Technology page, how the job board quotes pay — so nothing
   here is a new claim. */
const differences: FlipCard[] = [
  {
    t: "What counts as proof", icon: "checklist",
    line: "The same skill is shown in different ways.",
    d: "In technology it\u2019s what someone has built, and whether they ran it in production. In healthcare it starts with licences and credentials, which we raise at the brief, not at the offer. In sales it\u2019s the number, and what the plan was.",
  },
  {
    t: "How pay is built", icon: "pay",
    line: "Compare it the wrong way and the offer misses.",
    d: "Sales pay is base plus commission, so we compare on-target earnings. Technology contracts are priced by the hour or day, and permanent roles by salary. A wrong comparison often shows up only when the offer is turned down.",
  },
  {
    t: "Where the people are", icon: "pool",
    line: "Who you can reach depends on who employs them now.",
    d: "In telecom that means the operators and the suppliers who build for them. In automotive it\u2019s carmakers, their suppliers and the new mobility companies. Many aren\u2019t applying anywhere, so your partner approaches them directly.",
  },
  {
    t: "What loses the hire", icon: "risk",
    line: "Good searches fail for different reasons.",
    d: "In technology, a slow process loses people to a faster offer, so we schedule the interviews and gather feedback after every round. In legal, the risk is word getting out before the person in the seat knows the search is running.",
  },
];


/* What someone hiring by industry asks. Every answer restates something the
   site already says: the practices, What adapts above, Direct Hire (salary
   benchmarking, confidentiality, delivery date), Employer of Record. */
const industryNames = sentenceList(practices.map((p) => (p.id === "people" ? "people and HR" : p.navLabel.toLowerCase().replace(" & ", " and "))));
const faq: FaqItem[] = [
  { q: "Which industries do you recruit for, and what if ours isn\u2019t listed?", a: `Ten: ${industryNames}. If yours isn\u2019t one of them, send us the brief anyway. If it is a search we can run well, a partner takes it on. If it isn\u2019t, you will hear that on the first call.` },
  { q: "Why does it matter that a recruiter knows our industry?", a: "Because the same job title means different things. What counts as proof, how pay is built, where the people work now and what makes a search fail all change with the industry. A recruiter who doesn\u2019t know that sends you people who match the CV and not the job." },
  { q: "Can you tell us what a role should pay in our industry?", a: "Yes. Retained searches include salary benchmarking. On every other search we settle how pay compares in your industry at the brief, so the offer doesn\u2019t miss at the end." },
  { q: "We\u2019re building a team in a new country. Can you help?", a: `Yes. We recruit in ${marketsSentence()}. If you don\u2019t have a company set up there yet, we can employ the person for you as Employer of Record, and handle the contract, payroll and tax.` },
  { q: "Can you run a search without our name on it?", a: "Yes. We sign an NDA on request, approach people directly, and keep your name out of the search until you choose to share it. It is common when a senior person is being replaced." },
  { q: "How long will it take?", a: "It depends on the role and the industry. We agree a delivery date with you when we take the brief. If it has to move, you hear it from us early." },
  { q: "What does it cost?", a: costAnswer },
  { q: "What happens if a hire doesn\u2019t work out?", a: guaranteeAnswer },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function IndustriesPage() {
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
          Six in view, sliding; on phones all ten are one compact list. */}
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
        <div className="wrap ind-eval-in">
          <div className="ind-eval-txt">
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>How we evaluate</div>
            <h2 className="section-h2 gs sec-h">One framework, <em>calibrated by industry.</em></h2>
            <p className="ind-lede gs">The seven dimensions are the same everywhere. The benchmark on each one is set by the industry, which is the part a generalist search gets wrong.</p>
            <p className="ind-lede gs">We agree that benchmark with you as a scorecard before the search starts, and measure every candidate against it.</p>
            <a className="ind-eval-go gs" href="#what-changes">See what changes <span aria-hidden="true">&darr;</span></a>
          </div>
          <CriteriaWheel items={criteria} centre="Your next hire" />
        </div>
      </section>

      {/* WHAT CHANGES BETWEEN INDUSTRIES */}
      <section className="section inv ind-diff" id="what-changes">
        <div className="wrap">
          <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What adapts</div>
          <h2 className="section-h2 gs ind-h-inv">What changes <em>between industries.</em></h2>
          <p className="ind-lede gs">The framework holds. These four things move with the industry, so we settle them with you at the brief.</p>
          <FlipCards items={differences} />
        </div>
      </section>

      {/* WHAT WE PUT IN WRITING */}
      <section className="section lt ind-written">
        <div className="wrap ind-gt-in">
          <div className="ind-gt-side">
            <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>What we put in writing</div>
            <h2 className="section-h2 gs sec-h">Four things we commit to <em>on the first call.</em></h2>
            <p className="ind-lede gs">Each one is something we either do or don&rsquo;t, so you can hold us to it.</p>
          </div>
          <ul className="ind-gt gs">
            {writtenGuarantees.map(([when, t, d]) => (
              <li key={t}>
                <svg className="ind-gt-tick" width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true"><circle cx="15" cy="15" r="15" fill="currentColor" /><path d="M9.5 15.4l3.7 3.7 7.3-7.6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div>
                  <h3 className="ind-gt-t">{t}</h3>
                  <p className="ind-gt-d">{d}</p>
                </div>
                <span className="ind-gt-when">{when}</span>
              </li>
            ))}
          </ul>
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
