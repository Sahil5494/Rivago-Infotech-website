import type { Metadata } from "next";
import Link from "next/link";
import { routes, firm } from "@/lib/routes";
import { costAnswer, guaranteeAnswer } from "@/lib/terms";
import { ogBase } from "@/lib/og";
import { testimonials } from "@/lib/testimonials";
import Faq, { type FaqItem } from "@/components/Faq";
import LogoMarquee from "@/components/LogoMarquee";
import ProcessTimeline, { type TimelineStep } from "@/components/ProcessTimeline";
import RoleIcon from "@/components/RoleIcon";
import StartExamples, { type Example } from "./StartExamples";
import ServiceExplorer, { type Service } from "./ServiceExplorer";

/* The Services hub, in the order the firm set on 27 December 2026: top with
 * three choices, where to start, the services, why Rivago, how we evaluate,
 * how it works, explore each service, FAQ. Its layout is its own, on purpose:
 * the firm asked for it to look different from the industry pages.
 *
 * Every term here repeats that service's own page. Change them together. */

const BASE = "https://rivagoinfotech.com";
const title = "Staffing & Recruitment Services | Rivago Infotech";
const description =
  "Seven ways to hire: direct hire, contract, temporary, executive search, RPO, interim leadership and Employer of Record, across the US, Canada, the UAE and India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE}${routes.services}` },
  openGraph: { ...ogBase, type: "website", siteName: "Rivago Infotech", title, description, url: routes.services },
};

/* Each service in full, shown once, in the explorer. `not` repeats what the
   service pages' FAQs already admit. */
const services: Service[] = [
  { t: "Direct hire", d: "Permanent people for your own team, at any level.", icon: "recruit", href: routes.directHire, who: "Yours", pay: "A fee when someone starts", safe: "90-day replacement guarantee", good: ["The work has no end date", "You want them on your team from day one"], not: "The work ends in a few months. Use contract instead." },
  { t: "Executive search", d: "Confidential searches for VP to C\u2011suite roles.", icon: "target", href: routes.executiveSearch, who: "Yours", pay: "A retainer, usually in three parts", safe: "12-month replacement guarantee", good: ["The role leads part of your company", "The search has to stay confidential"], not: "The seat is empty and can\u2019t wait. Start with interim leadership." },
  { t: "Contract & contract-to-hire", d: "Skilled people for a fixed term. Keep them if it works out.", icon: "regulatory", href: routes.contractStaffing, who: "Ours", pay: "The hours they work", safe: "Replaced free in the first two weeks", good: ["You have a project with an end", "You want to work together before you commit"], not: "You already know you need them for good. Use direct hire." },
  { t: "Temporary staffing", d: "Extra people for busy seasons, peaks and leave cover.", icon: "plan", href: routes.temporaryStaffing, who: "Ours", pay: "The time they work", safe: "Same-day cover if someone doesn\u2019t arrive", good: ["You need more hands for days or weeks", "The numbers go up and down"], not: "You need one specialist for months. Use contract." },
  { t: "Interim leadership", d: "An experienced leader to hold the role while you decide.", icon: "org", href: routes.interimLeadership, who: "Neither. They work on assignment", pay: "The days they work", safe: "Replaced free in the first two weeks", good: ["A leader has left suddenly", "You need senior judgment, but not full-time"], not: "You want advice only. That\u2019s a consultant, and we\u2019ll say so." },
  { t: "Recruitment outsourcing (RPO)", d: "A recruiting team that works inside yours, under your brand.", icon: "people", href: routes.rpo, who: "Yours", pay: "A monthly or project fee", safe: "Targets in writing, reported every week", good: ["You hire about fifty people a year or more", "Your own recruiters can\u2019t keep up"], not: "You hire fewer than that. Direct hire usually costs less." },
  { t: "Employer of Record", d: "Hire in a country where you have no company. We employ them.", icon: "globe", href: routes.employerOfRecord, who: "Ours", pay: "A monthly fee per person, plus employer costs", safe: "We handle a lawful exit", good: ["You\u2019ve found the person already", "You have no company in their country"], not: "You\u2019ll have more than about fifteen people there. Your own company usually costs less." },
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
const staffing: { id?: string; t: string; d: string; href: string; facts: [string, string, string, string] }[] = [
  { id: "for-good", t: "Direct hire", d: "You know the job is here to stay.", href: routes.directHire, facts: ["The work has no end, and you want someone who grows with the team.", "The search and the screening. You meet three to five people, not thirty.", "One fee, when they start.", "They quit in the first 90 days? We search again, with no new fee."] },
  { id: "for-a-while", t: "Contract", d: "You need the skill, not another salary.", href: routes.contractStaffing, facts: ["A project has a deadline, and nobody on your team has done it before.", "The contract, the payroll and the tax.", "Only the hours you approve.", "Not right in the first two weeks? We replace them free."] },
  { t: "Contract-to-hire", d: "You want to see them work first.", href: routes.contractStaffing, facts: ["The CV looks right, but you\u2019ve been wrong before.", "Their payroll, until you decide.", "The hours. What it costs to keep them is agreed before they start.", "Not right in the first two weeks? We replace them free."] },
  { t: "Temporary", d: "You\u2019re short of people right now.", href: routes.temporaryStaffing, facts: ["It\u2019s your busy season, or someone is on leave.", "The contracts, the payroll and the insurance.", "The time they work. Fewer people next week? Just tell us.", "Someone doesn\u2019t show up? We cover it the same day."] },
];
const factLabels = ["Choose it when", "We take care of", "You pay for", "If it goes wrong"];
const specialist: [string, string, string, string][] = [
  ["Executive search", "For the seat you can\u2019t get wrong", "target", routes.executiveSearch],
  ["Interim leadership", "For the seat that can\u2019t stay empty", "org", routes.interimLeadership],
  ["RPO", "When hiring is a full-time job", "people", routes.rpo],
  ["Employer of Record", "When you have no company there", "globe", routes.employerOfRecord],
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

/* The Industries page's seven criteria, as the scorecard they are marked on. */
const criteria: [string, string][] = [
  ["Technical competency", "The skills the role needs"],
  ["Industry experience", "Time in your industry, or one close to it"],
  ["Business understanding", "How their work affects cost and customers"],
  ["Career progression", "What they took on, and why they moved"],
  ["Leadership capability", "Who they\u2019ve led, where the role calls for it"],
  ["Communication skills", "How clearly they explain their work"],
  ["Organizational fit", "How they work, and how your team works"],
];

const reasons: [string, string][] = [
  ["One partner, start to finish", "The person who takes your brief runs your search."],
  ["A date, in writing", "Agreed on the first call. If it has to move, you hear from us early."],
  ["A short list, not a pile of CVs", "Three to five candidates for a permanent role, each with written notes."],
  ["We\u2019ll tell you if you need less", "If a smaller service is enough, that\u2019s the one we\u2019ll suggest."],
];

/* The homepage's timeline, saying who does what instead of its five stages. */
const steps: TimelineStep[] = [
  { n: "01", name: "Brief", short: "We agree the must-haves, the date and the right service.", deliverable: "One sixty-minute call" },
  { n: "02", name: "First profiles", short: "We approach people directly and show you a few early.", deliverable: "Tell us what to correct" },
  { n: "03", name: "Screening", short: "We interview each person and write up our notes.", deliverable: "Nothing" },
  { n: "04", name: "Interviews", short: "We schedule every round and collect the feedback.", deliverable: "Meet them and choose" },
  { n: "05", name: "First day", short: "We handle the offer and any counter-offer.", deliverable: "Welcome them on day one" },
];

const faq: FaqItem[] = [
  { q: "What\u2019s the difference between contract, contract-to-hire and direct hire?", a: "With contract, the person works for you for a fixed term and stays on our payroll. Contract-to-hire starts the same way, and you can move them to your payroll later. With direct hire, they join your payroll from the first day." },
  { q: "How quickly can you find people?", a: "It depends on the role. A clear contract role moves faster than an executive search. On the first call we agree a delivery date in writing, and if it has to move, you hear from us early." },
  { q: "We already have a staffing partner. Can we still work with you?", a: "Yes. We can work next to other agencies or exclusively. If sharing a role makes it harder to fill, we\u2019ll tell you." },
  { q: "Can you hire a whole team?", a: "Yes. For a project, we can set up and run a contract team for you, with one contract and one point of contact. For steady hiring at volume, a dedicated team can work under your brand and in your own hiring system." },
  { q: "What does it cost?", a: costAnswer },
  { q: "What happens if a hire doesn\u2019t work out?", a: guaranteeAnswer },
];

const quote = testimonials.find((t) => t.badge.startsWith("Banking"));

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE}${routes.services}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Staffing and recruitment services",
    itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.t, url: `${BASE}${s.href}` })),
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

export default function ServicesPage() {
  return (
    <>
      {jsonLd.map((d) => <script key={d["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />)}

      {/* ── TOP ── one button, three choices. */}
      <header className="page-hero inv svx-hero">
        <div className="svx-hero-in">
          <div>
            <Eyebrow>Staffing services</Eyebrow>
            <h1 className="gs">Staffing for every role, <em>at every level.</em></h1>
            <p className="lead gs">Tell us the work. One partner helps you choose the right way to hire, and runs the search.</p>
            <div className="svx-btns gs"><button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button></div>
          </div>
          <div className="svx-doors gs" role="group" aria-label="What do you need?">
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
          <div className="svx-panel gs">
            <ul className="svx-cols">
              {staffing.map((x) => (
                <li key={x.t} id={x.id}>
                  <Link href={x.href}>
                    <h3>{x.t}</h3>
                    <p>{x.d}</p>
                    {x.facts.map((f, k) => <span className="svx-fact" key={factLabels[k]}><i>{factLabels[k]}</i><b>{f}</b></span>)}
                    <span className="svx-cols-go">See how it works <Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="svx-spec" id="help-with-hiring">
              <p>Need something more specialized?</p>
              <ul>{specialist.map(([t, d, icon, href]) => <li key={t}><Link href={href}><RoleIcon name={icon} /><span><b>{t}</b><i>{d}</i></span></Link></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY RIVAGO ── a client's words, then four things we do. */}
      <section className="inv svx-why" id="why-rivago">
        <div className="wrap">
          <div>
            <Eyebrow>Why Rivago</Eyebrow>
            <h2 className="section-h2 gs">You get a partner, <em>not a middleman.</em></h2>
            {quote && <figure className="gs"><blockquote>&ldquo;{quote.quote}&rdquo;</blockquote><figcaption><b>{quote.name}</b>{quote.role}</figcaption></figure>}
          </div>
          <div>
            <ul>{reasons.map(([t, d]) => <li className="gs" key={t}><b>{t}</b>{d}</li>)}</ul>
            <p className="svx-count gs"><b>{firm.hiresPlaced}</b>hires placed since {firm.foundedYear}</p>
          </div>
        </div>
      </section>

      {/* ── HOW WE EVALUATE ── the scorecard itself. */}
      <section className="section lt sec-roles sec-gap" id="how-we-evaluate">
        <div className="wrap svx-eval">
          <div>
            <Eyebrow>How we evaluate</Eyebrow>
            <h2 className="section-h2 gs sec-h">Everyone is marked on <em>the same scorecard.</em></h2>
            <p className="ind-lede gs">You agree it with us before the search starts. We interview each person against it, and write down why we recommend them.</p>
            <p className="ind-lede gs">What each line means changes with the job. For engineers, the first one includes a coding task. In healthcare, it starts with licenses.</p>
            <Link className="ind-eval-go gs" href={routes.industries}>See it for your industry <Arrow /></Link>
          </div>
          <div className="svx-card gs">
            <div className="svx-card-h"><b>Your scorecard</b><span>Agreed at the brief</span></div>
            <ol>
              {criteria.map(([t, d]) => (
                <li key={t}><span className="svx-tick" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg></span><b>{t}</b><span>{d}</span></li>
              ))}
            </ol>
            <div className="svx-card-f">Written notes come with every candidate we recommend.</div>
          </div>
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

      {/* ── EXPLORE EACH SERVICE ── */}
      <section className="section lt probs sec-gap" id="explore">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>Explore each service</Eyebrow><h2 className="section-h2 gs sec-h">What you pay for, <em>and when it fits.</em></h2></div>
            <p className="gs">Pick a service to see its terms, when it fits, and when something else is better.</p>
          </div>
          <ServiceExplorer services={services} />
        </div>
      </section>

      <section className="section lt sec-roles sec-gap svx-faq">
        <div className="wrap">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="section-h2 gs sec-h">What companies ask <em>before they sign.</em></h2>
          <Faq items={faq} />
          <p className="svx-mail gs">Have another question? Email <a href="mailto:questions@rivagoinfotech.com">questions@rivagoinfotech.com</a></p>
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
