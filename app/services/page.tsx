import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { routes, firm, industryHref, articleHref } from "@/lib/routes";
import { sectorExtras } from "@/app/industries/sector-data";
import { articles } from "@/app/resources/data";
import { JOBS, regionOf } from "@/app/view-jobs/jobs-data";
import IndustryIcon from "@/components/IndustryIcon";
import { costAnswer, guaranteeAnswer } from "@/lib/terms";
import { ogBase } from "@/lib/og";
import { testimonials } from "@/lib/testimonials";
import Faq, { type FaqItem } from "@/components/Faq";
import LogoMarquee from "@/components/LogoMarquee";
import ProcessTimeline, { type TimelineStep } from "@/components/ProcessTimeline";
import RoleIcon from "@/components/RoleIcon";
import ServicePanel, { type Service, type Special } from "./ServicePanel";
import EvalWheel, { type EvalPoint } from "./EvalWheel";
import ServiceMotion from "./ServiceMotion";
import StartExamples, { type Example } from "./StartExamples";

/* The Services hub, in the order the firm set on 27 December 2026: top with
 * three choices, where to start, the services, why Rivago, how we evaluate,
 * how it works, clients, FAQ (the explorer was taken out on 28 December 2026). Its layout is its own, on purpose:
 * the firm asked for it to look different from the industry pages.
 *
 * Every term here repeats that service's own page. Change them together. */

const BASE = "https://rivagoinfotech.com";
const title = "Staffing Solutions: Direct Hire, Contract, Temporary | Rivago";
const description =
  "Seven ways to hire: direct hire, contract, temporary, executive search, RPO, interim leadership and Employer of Record, across the US, Canada, the UAE and India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE}${routes.services}` },
  openGraph: { ...ogBase, type: "website", siteName: "Rivago Infotech", title, description, url: routes.services },
};

/* All seven, for search engines' list of what this page covers. */
const services: [string, string][] = [
  ["Direct hire", routes.directHire],
  ["Contract & contract-to-hire", routes.contractStaffing],
  ["Temporary staffing", routes.temporaryStaffing],
  ["Executive search", routes.executiveSearch],
  ["Interim leadership", routes.interimLeadership],
  ["Recruitment outsourcing (RPO)", routes.rpo],
  ["Employer of Record", routes.employerOfRecord],
];

/* The firm's four points from the first version of this page, which it asked
   for back on 28 December 2026, when it also confirmed that 7+ years holds
   for every search. The last field is a RoleIcon name. */
const strengths: [string, string, string][] = [
  ["Senior recruiters only", "Nobody learns the job on your role. Every search is run by a specialist with 7+ years in your field.", "gmp"],
  ["Access to hidden talent", "The people you want aren\u2019t applying. We go and find them, and we call them directly.", "search"],
  ["Inclusive shortlists", "Everyone is scored on the same questions. The best person gets through, not the most familiar one.", "scales"],
  ["Care past the offer", "We don\u2019t disappear on day one. We check in with both sides at 3, 6 and 12 months.", "plan"],
];

/* The three choices in the hero. */
const groups: { id: string; ask: string; list: string }[] = [
  { id: "for-good", ask: "Someone for good", list: "Direct hire, Executive search" },
  { id: "for-a-while", ask: "Someone for a while", list: "Contract, Temporary staffing, Interim leadership" },
  { id: "help-with-hiring", ask: "Help with the hiring itself", list: "RPO, Employer of Record" },
];

/* The panel: the four ways to staff a team, by how much the client is ready to
   commit, then the specialist services, as the menu groups them. The terms
   are the service pages' own. The ids are where the hero's choices land. */
const staffing: Service[] = [
  { id: "for-good", for: "for-good", t: "Direct hire", d: "You know the job is here to stay.", href: routes.directHire, facts: ["The work has no end, and you want someone who grows with the team.", "The search and the screening. You meet three to five people.", "One fee, when they start.", "They quit or don\u2019t perform in the first 90 days? We search again, with no new fee."] },
  { id: "for-a-while", for: "for-a-while", t: "Contract", d: "You need the skill, not another salary.", href: routes.contractStaffing, facts: ["A project has a deadline, and nobody on your team has done it before.", "The contract, the payroll and the tax.", "Only the hours you approve.", "Not right in the first two weeks? We replace them free."] },
  { for: "for-a-while", t: "Contract-to-hire", d: "You want to see them work first.", href: routes.contractStaffing, facts: ["The CV looks right, but you\u2019ve been wrong before.", "Their payroll, until you decide.", "The hours. What it costs to keep them is agreed before they start.", "Not right in the first two weeks? We replace them free."] },
  { for: "for-a-while", t: "Temporary", d: "You\u2019re short of people right now.", href: routes.temporaryStaffing, facts: ["It\u2019s your busy season, or someone is on leave.", "The contracts, the payroll and the insurance.", "The time they work. Fewer people next week? Just tell us.", "Someone doesn\u2019t show up? We cover it the same day."] },
];
const factLabels = ["Choose it when", "We take care of", "You pay for", "If it goes wrong"];
const specialist: Special[] = [
  { t: "Executive search", d: "For the seat you can\u2019t get wrong", icon: "target", href: routes.executiveSearch, for: "for-good" },
  { t: "Interim leadership", d: "For the seat that can\u2019t stay empty", icon: "org", href: routes.interimLeadership, for: "for-a-while" },
  { t: "RPO", d: "When hiring is a full-time job", icon: "people", href: routes.rpo, for: "help-with-hiring" },
  { t: "Employer of Record", d: "When you have no company there", icon: "globe", href: routes.employerOfRecord, for: "help-with-hiring" },
];

/* "Where to start": one request, and the hires it could turn into, for three
   kinds of client. Examples, not clients; the page says so. */
const examples: Example[] = [
  {
    tab: "Finance",
    says: "We need a financial controller before year-end.",
    asks: ["Who closes the books now?", "What must be ready by year-end?", "Is this a new job, or a replacement?"],
    leads: [["The job is settled", "Hire for good", routes.directHire], ["Year-end can\u2019t wait", "Bring in an interim controller", routes.interimLeadership], ["The job may change", "Start on contract, then decide", routes.contractStaffing]],
  },
  {
    tab: "IT",
    says: "Our lead data engineer just quit, mid-project.",
    asks: ["How much of the project is left?", "Who can cover it today?", "Will you need them after it ends?"],
    leads: [["The project will end", "Bring in a contractor", routes.contractStaffing], ["There\u2019s more work after it", "Hire for good", routes.directHire], ["You\u2019re not sure yet", "Start on contract, then decide", routes.contractStaffing]],
  },
  {
    tab: "Operations",
    says: "Our plant manager is leaving. We need a new one by March.",
    asks: ["Why are they leaving?", "What must be running by March?", "Will the job be the same next year?"],
    leads: [["The job is settled", "Hire for good", routes.directHire], ["The plant can\u2019t wait", "Bring in an interim manager", routes.interimLeadership], ["The job may change", "Start on contract, then decide", routes.contractStaffing]],
  },
];

/* The Industries page's seven criteria, in its order, as the questions behind
   them. Examples of what is asked; the exact words change with the job. The
   firm confirmed on 28 December 2026 that its recruiters ask questions like
   these. */
const points: EvalPoint[] = [
  { t: "Technical competency", s: "Technical", q: "What did you do yourself, and what would you change now?", strong: "They name their own part, and the mistake they made in it.", worry: "It\u2019s \u201cwe\u201d from start to finish. We still don\u2019t know what they did.", icon: "checklist" },
  { t: "Industry experience", s: "Industry", q: "What\u2019s harder about this job than people think?", strong: "A detail that only someone who has done the job would know.", worry: "An answer that would fit any industry.", icon: "briefcase" },
  { t: "Business understanding", s: "Business", q: "What changed for the business because of your work?", strong: "They connect it to a customer, a cost or a deadline.", worry: "A list of tasks, and no results.", icon: "chart" },
  { t: "Career progression", s: "Career", q: "Why did you leave, and what did you learn there?", strong: "A clear reason that matches the CV.", worry: "Every move was somebody else\u2019s fault.", icon: "steps" },
  { t: "Leadership capability", s: "Leadership", q: "When did your team disagree with you?", strong: "They tell us what they changed, or why they didn\u2019t.", worry: "They say it has never happened.", icon: "flag" },
  { t: "Communication skills", s: "Communication", q: "Can you explain it to someone outside your field?", strong: "We understand it in two minutes.", worry: "We ask again, and get more jargon.", icon: "speech" },
  { t: "Organizational fit", s: "Fit", q: "What kind of manager gets the best out of you?", strong: "They\u2019re honest about what doesn\u2019t suit them.", worry: "Any manager is fine, any team is fine.", icon: "overlap" },
];

/* Who we hire: the ten industries, by what those people do for the client, so
   the page reads as a complete staffing firm and not only an IT one. The roles
   are the industry pages' own; the counts come from the job board, and an
   industry with nothing open shows none. */
const teams: { t: string; list: [string, string, string][] }[] = [
  { t: "They build it.", list: [
    ["technology", "Technology", "Software, data, cloud, AI and QA"],
    ["telecom", "Telecom", "Networks, 5G and field operations"],
    ["aerospace", "Aerospace & defense", "Manufacturing and systems engineering"],
    ["automotive", "Automotive", "Manufacturing, battery and software"],
  ] },
  { t: "They look after people.", list: [
    ["healthcare", "Healthcare", "Nursing, clinical research and quality"],
    ["people", "People & HR", "HR partners and talent acquisition"],
  ] },
  { t: "They protect the business.", list: [
    ["finance", "Finance", "Accounting, treasury and compliance"],
    ["legal", "Legal", "Counsel, privacy and contracts"],
  ] },
  { t: "They keep it moving.", list: [
    ["supply", "Supply & operations", "Supply chain, logistics and plant"],
    ["sales", "Sales & marketing", "Account executives and demand generation"],
  ] },
];
const openRoles = (id: string) => JOBS.filter((j) => (sectorExtras[id]?.jobDepts ?? []).includes(j.dept)).length;

/* Where we hire: the four markets and the three offices (lib/routes.ts). The
   UAE has no office, so it says what we do there instead. x and y are each
   place on the map file, in percent. */
const inMarket = (code: string) => JOBS.filter((j) => regionOf(j.c) === code).length;
const places: { t: string; d: string; open: number; pin: string; office?: boolean; x: number; y: number; side: "l" | "r" }[] = [
  { t: "United States", d: "Our headquarters are in Wilmington, Delaware.", open: inMarket("US"), pin: "Wilmington", office: true, x: 24.76, y: 54.7, side: "r" },
  { t: "Canada", d: "Our office in Ayr, Ontario covers the Canadian market.", open: inMarket("Canada"), pin: "Ayr", office: true, x: 22.74, y: 49.7, side: "l" },
  { t: "UAE", d: "We recruit here too, from our other offices.", open: inMarket("UAE"), pin: "UAE", x: 78.95, y: 74.7, side: "l" },
  { t: "India", d: "We recruit here from our office in Pune.", open: inMarket("India"), pin: "Pune", office: true, x: 87.02, y: 81.5, side: "r" },
];

/* From the blog: four published articles, the first one large. Picked for the
   photos and the spread of work, and none about cost: the firm doesn't want
   this page to read as being about money. */
const reads = ["offer-declined", "uae-licensing", "interview-rounds", "skills-based-hiring"].flatMap((id) => {
  const a = articles.find((x) => x.id === id);
  return a?.image ? [{ id, title: a.title, kind: a.categoryLabel, time: a.readTime, image: a.image }] : [];
});

/* Why Rivago, as figures a client can check: the FAQ, Direct Hire and the
   firm's own facts (lib/routes.ts). */
const proof: [string, string, string][] = [
  ["1", "date, in writing", "We agree it on your first call. If it has to move, you hear from us early."],
  ["3\u20135", "people to meet", "For a permanent role, not thirty CVs. If none of them fit, we go again."],
  ["90", "days covered", "If a permanent hire quits, or you let them go for poor performance, we start the search again."],
  [firm.hiresPlaced, "people placed", `Since we started in ${firm.foundedYear}.`],
];

/* The homepage's timeline, saying who does what instead of its five stages. */
const steps: TimelineStep[] = [
  { n: "01", name: "Brief", short: "We agree the must-haves, the date and the right service.", deliverable: "One sixty-minute call" },
  { n: "02", name: "First profiles", short: "We approach people directly and show you a few early.", deliverable: "Tell us what to correct" },
  { n: "03", name: "Screening", short: "We interview each person and write up our notes.", deliverable: "Nothing" },
  { n: "04", name: "Interviews", short: "We schedule every round and collect the feedback.", deliverable: "Meet them and choose" },
  { n: "05", name: "First day", short: "We handle the offer and any counter-offer.", deliverable: "Welcome them on day one" },
];

/* Every answer restates terms already on the individual service pages;
   change them together. People first, then changes. Cost is one question, last: the client doesn't want the page to read as being about money. How a direct hire fee is worked out is on that page. */
const faq: FaqItem[] = [
  { q: "Who actually works on my role?", a: "The partner who takes your brief runs the search. You won\u2019t explain the job to one person and then get CVs from someone you\u2019ve never spoken to." },
  { q: "How quickly can you find people?", a: "It depends on the role. A clear contract role moves faster than an executive search. On the first call we agree a delivery date in writing, and if it has to move, you hear from us early." },
  { q: "Can you hire a whole team?", a: "Yes. For a project, we can set up and run a contract team for you, with one contract and one point of contact. For steady hiring at volume, a dedicated team can work under your brand and in your own hiring system." },
  { q: "We already use another agency. Can we still work with you?", a: "Yes. We can work next to other agencies or exclusively. If sharing a role makes it harder to fill, we\u2019ll tell you." },
  { q: "What if you can\u2019t fill the role?", a: "We tell you why: the pay is below market, the location is limiting, or the job description asks for two different people. For direct hire, you pay nothing. Executive search is retained, so its payments are set out in the agreement." },
  { q: "What happens if a hire doesn\u2019t work out?", a: guaranteeAnswer },
  { q: "Can we keep a contractor for good?", a: "Yes. What it costs is agreed at the start, not when you\u2019ve already decided you want them. The fee usually gets smaller the longer they\u2019ve worked for you, and after an agreed period there\u2019s no fee at all." },
  { q: "What does it cost?", a: costAnswer },
];

/* The banking client leads; finance and technology follow. */
const quotes = ["Banking", "Financial services", "Technology"].flatMap((b) => testimonials.filter((t) => t.badge.startsWith(b)));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Staffing Solutions", item: `${BASE}${routes.services}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Staffing and recruitment services",
    itemListElement: services.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, url: `${BASE}${href}` })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="eyebrow ew-light gs ind-eyb"><span className="eyebrow-dot"></span>{children}</div>
);

const WorldMap = ({ pins, alt }: { pins: typeof places; alt: string }) => (
  <div className="svx-map-in">
    {/* eslint-disable-next-line @next/next/no-img-element -- a local SVG; next/image adds nothing */}
    <img src="/assets/services/markets-map.svg" width="1240" height="475" alt={alt} loading="lazy" />
    {pins.map((x) => <span key={x.pin} aria-hidden="true" className={`svx-pin ${x.side}${x.office ? "" : " ring"}`} style={{ left: `${x.x}%`, top: `${x.y}%` }}><b>{x.pin}</b></span>)}
  </div>
);

export default function ServicesPage() {
  return (
    <>
      {jsonLd.map((d) => <script key={d["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}

      <ServiceMotion />

      {/* ── TOP ── one button, three choices. */}
      <header className="page-hero inv svx-hero">
        <div className="svx-hero-in">
          <div>
            <div className="crumbs sj-crumbs"><Link href={routes.home}>Home</Link><span className="crumbs-sep">/</span><span aria-current="page">Staffing Solutions</span></div>
            <h1 className="gs">Staffing for every role, <em>at every level.</em></h1>
            <p className="lead gs">Tell us the work. One partner helps you choose the right way to hire, and runs the search.</p>
            <div className="svx-btns gs"><button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button></div>
          </div>
          <div className="svx-doors" role="group" aria-label="What do you need?">
            <p>What do you need?</p>
            {groups.map((g) => (
              <a href={`#${g.id}`} key={g.id}><span><b>{g.ask}</b><i>{g.list}</i></span><Arrow /></a>
            ))}
          </div>
        </div>
      </header>

      <section className="sec-logos" aria-label="Trusted by teams including">
        <div className="clients-label">Trusted by teams including</div>
        <LogoMarquee />
      </section>

      {/* ── WHERE TO START ── one card: why the situation comes first, and one
          request worked through. */}
      <section className="section lt sec-roles sec-gap" id="where-to-start">
        <div className="wrap">
          <div className="svx-story inv gs">
            <div className="svx-story-t">
              <Eyebrow>Where to start</Eyebrow>
              <h2 className="section-h2">Bring us the problem, <em>not the job title.</em></h2>
              <p>A job title tells us which seat is empty. It doesn&rsquo;t tell us what you need next.</p>
              <p>Get that wrong and you find out late. You hire for good, and the job changes within a year. Or you wait for the perfect person while nobody runs the team.</p>
              <p>So you don&rsquo;t need to know which service to ask for. Tell us what happened, and we&rsquo;ll work it out with you on the first call.</p>
              <div className="svx-btns">
                <button type="button" className="btn btn-prim" data-hire>Tell us what happened <Arrow /></button>
                <a className="btn btn-ghost" href="#services">I know what I need</a>
              </div>
            </div>
            <StartExamples examples={examples} />
          </div>
        </div>
      </section>

      {/* ── THE SERVICES ── one panel, four columns. */}
      <section className="section lt probs sec-gap" id="services">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>The services</Eyebrow><h2 className="section-h2 gs sec-h">Commit only as much <em>as the work needs.</em></h2></div>
            <p className="gs">Four ways to staff your team, from a permanent hire to extra hands for a week.</p>
          </div>
          <ServicePanel services={staffing} labels={factLabels} specials={specialist} />
          <p className="svx-ev-more gs">Still deciding between them? <Link href={articleHref("contract-vs-permanent")}>Read the guide: which one you need <Arrow /></Link></p>
        </div>
      </section>

      {/* ── WHO WE HIRE ── the ten industries in four cards. */}
      <section className="section lt sec-roles sec-gap svx-teams" id="who-we-hire">
        <div className="wrap">
          <div className="svx-head stack">
            <div><Eyebrow>Who we hire</Eyebrow><h2 className="section-h2 gs sec-h">Not one kind of role. <em>Every team you run.</em></h2></div>
            <p className="gs">A nurse, a controller and a plant manager need three different searches. Each one goes to a partner who knows that field.</p>
          </div>
          <div className="svx-who">
            {teams.map((g) => (
              <div className="gs" key={g.t}>
                <h3>{g.t}</h3>
                <ul>
                  {g.list.map(([id, name, roles]) => {
                    const n = openRoles(id);
                    return (
                      <li key={id}><Link href={industryHref(id)}>
                        <IndustryIcon name={id} />
                        <span><b>{name}</b><i>{roles}</i>{n > 0 && <em>{n} open {n === 1 ? "role" : "roles"}</em>}</span>
                        <Arrow />
                      </Link></li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHERE WE HIRE ── the four markets on a map, title inside the card. On
          a phone the map is two close-ups, each above its own two countries. */}
      <section className="section lt probs sec-gap svx-teams" id="where-we-hire">
        <div className="wrap">
          <div className="svx-map inv gs">
            <div className="svx-map-top">
              <div className="svx-map-t">
                <Eyebrow>Where we hire</Eyebrow>
                <h2 className="section-h2">Four countries. <em>One team.</em></h2>
                <p>We&rsquo;re {firm.people} people in three offices. If you have no company in one of these countries, we can employ the person for you.</p>
                <Link href={routes.employerOfRecord}>See how that works <Arrow /></Link>
              </div>
              <WorldMap pins={places} alt="Map showing our offices in Wilmington, Ayr and Pune, and the UAE, where we also recruit" />
            </div>
            <div className="svx-map-g">
              {[places.slice(0, 2), places.slice(2)].map((two, i) => (
                <div key={two[0].t}>
                  <div className={`svx-crop c${i + 1}`} aria-hidden="true"><WorldMap pins={two} alt="" /></div>
                  <ul>{two.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p>{x.open > 0 && <em>{x.open} open roles</em>}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY RIVAGO ── what we stand for, four figures, four habits. */}
      <section className="inv svx-why" id="why-rivago">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>Why Rivago</Eyebrow><h2 className="section-h2 gs">Don&rsquo;t take our word. <em>Hold us to it.</em></h2></div>
            <p className="gs">Anyone can say they care about your hiring. These are things you can check, starting with a date in writing.</p>
          </div>
          <div className="svx-proof">
            {/* What the firm stands for. It restates Direct Hire ("we will tell
                you why") and a client's own words: "If a candidate isn't
                right, they won't send them." */}
            <div className="svx-stand gs">
              <h3>We&rsquo;d rather send nobody than send the wrong person.</h3>
              <p>Sending more CVs is easy. It just moves the work to you.</p>
              <p>So we do the hard part first. If your brief is unclear, we say so. If the salary is too low for the market, we say that too. And if someone isn&rsquo;t right, you never see their CV.</p>
              <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
            </div>
            <ul>{proof.map(([n, t, d]) => <li className="gs" key={t}><p><b>{n}</b><span>{t}</span></p>{d}</li>)}</ul>
          </div>
          <ul className="svx-strong gs">
            {strengths.map(([t, d, icon]) => <li key={t}><RoleIcon name={icon} /><b>{t}</b><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      {/* ── HOW WE EVALUATE ── a circle with the question in the middle. */}
      <section className="section lt sec-roles sec-gap" id="how-we-evaluate">
        <div className="wrap">
          <EvalWheel items={points}>
            <Eyebrow>How we evaluate</Eyebrow>
            <h2 className="section-h2 gs sec-h">A CV can&rsquo;t answer <em>these seven questions.</em></h2>
            <p className="ind-lede gs">We agree the scorecard with you first. Then we interview everyone against it, in questions like these, and send you our notes.</p>
          </EvalWheel>
          <p className="svx-ev-more gs">Some jobs need more. Software engineers also complete a coding task, and we check healthcare licenses before you meet anyone. <Link href={routes.industries}>See your industry <Arrow /></Link></p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── the homepage's timeline. */}
      <section className="section inv svx-work" id="how-a-search-runs">
        <div className="wrap">
          <div className="apr-head">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="section-h2 gs">We do the work. <em>You make the choice.</em></h2>
            <p className="apr-lead gs">The same partner stays with you from the brief to the first day, whichever service you choose.</p>
          </div>
          <ProcessTimeline steps={steps} label="Step" chip="Your part" />
        </div>
      </section>

      {/* ── CLIENTS ── real quotes, anonymised as the clients approved. */}
      <section className="section lt probs sec-gap" id="clients">
        <div className="wrap">
          <Eyebrow>Clients</Eyebrow>
          <h2 className="section-h2 gs sec-h">What it&rsquo;s like <em>to work with us.</em></h2>
          <div className="svx-said">
            {quotes.map((q) => (
              <figure className="gs" key={q.badge}><blockquote>&ldquo;{q.quote}&rdquo;</blockquote><figcaption><b>{q.name}</b>{q.role}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── FROM THE BLOG ── */}
      <section className="section lt sec-roles sec-gap svx-reads" id="guides">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>From our blog</Eyebrow><h2 className="section-h2 gs sec-h">Worth reading <em>before you hire.</em></h2></div>
            <Link className="svx-reads-all gs" href={routes.resources}>All guides <Arrow /></Link>
          </div>
          <div className="svx-reads-in">
            {reads.map((r, i) => (
              <Link className="gs" href={articleHref(r.id)} key={r.id}>
                <span className="svx-reads-ph"><Image src={r.image.src} alt={r.image.alt} fill sizes={i === 0 ? "(max-width: 900px) 100vw, 690px" : "(max-width: 900px) 40vw, 220px"} /></span>
                <span className="svx-reads-t"><i>{r.kind} &middot; {r.time}</i><h3>{r.title}</h3></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-sec sj-faq sec-faq sec-gap svx-faq">
        <div className="sj-in sj-faq-grid">
          <div className="sj-faq-side">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="section-h2 gs">What companies ask <em>before they sign.</em></h2>
            <p className="sj-faq-lede gs">Straight answers on people, timing and what happens when plans change.</p>
            <div className="sj-faq-more gs">
              <span className="sj-faq-more-t">Have another question?</span>
              <span className="sj-faq-more-d">Email us at <a className="sj-faq-mail" href="mailto:questions@rivagoinfotech.com">questions@rivagoinfotech.com</a>.</span>
              <a className="sj-faq-btn" href="mailto:questions@rivagoinfotech.com">Send an email <Arrow /></a>
            </div>
          </div>
          <div className="sj-faq-list">
            <Faq items={faq} />
          </div>
        </div>
      </section>

      {/* ── CTA ── a full-width band. */}
      <section className="inv svx-end">
        <div className="wrap">
          <h2 className="gs">Not sure which one? <em>Just tell us the work.</em></h2>
          <div className="gs">
            <p>We&rsquo;ll recommend a service and say why. The partner who reads your brief runs the search.</p>
            <div className="svx-btns">
              <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
              <Link className="btn btn-ghost" href={routes.viewJobs}>I&rsquo;m looking for a job</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
