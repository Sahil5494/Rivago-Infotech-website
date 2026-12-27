/* eslint-disable @next/next/no-img-element -- local article pictures, sized by CSS */
import type { Metadata } from "next";
import Link from "next/link";
import { routes, firm, offices, numberWord, marketsSentence, industryHref, articleHref } from "@/lib/routes";
import { costAnswer, guaranteeAnswer } from "@/lib/terms";
import { ogBase } from "@/lib/og";
import { practices } from "@/app/industries/data";
import { articles } from "@/app/resources/data";
import { testimonials } from "@/lib/testimonials";
import Faq, { type FaqItem } from "@/components/Faq";
import LogoMarquee from "@/components/LogoMarquee";
import ProcessTimeline, { type TimelineStep } from "@/components/ProcessTimeline";
import RoleIcon from "@/components/RoleIcon";
import GlobeCanvas from "./_components/GlobeCanvas";
import ServiceFinder, { type Need } from "./ServiceFinder";

/* The Services hub. Its own layout, on purpose: the firm asked for it to look
 * different from the industry pages. It is built round one question, "which
 * service do I need?": a finder in the hero, how long each kind of hire
 * lasts, then the seven with their terms.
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

/* `d` describes it. `who`, `pay` and `safe` are its terms: whose
   payroll the person is on, what the client is billed, and what
   happens when it doesn't work out. */
const services: { t: string; d: string; icon: string; href: string; who: string; pay: string; safe: string }[] = [
  { t: "Direct hire", d: "Permanent people for your own team, at any level.", icon: "recruit", href: routes.directHire, who: "Yours", pay: "A fee when someone starts", safe: "90-day replacement guarantee" },
  { t: "Contract & contract-to-hire", d: "Skilled people for a fixed term. Keep them if it works out.", icon: "regulatory", href: routes.contractStaffing, who: "Ours", pay: "The hours they work", safe: "Replaced free in the first two weeks" },
  { t: "Temporary staffing", d: "Extra people for busy seasons, peaks and leave cover.", icon: "plan", href: routes.temporaryStaffing, who: "Ours", pay: "The time they work", safe: "Same-day cover if someone doesn\u2019t arrive" },
  { t: "Executive search", d: "Confidential searches for VP to C\u2011suite roles.", icon: "target", href: routes.executiveSearch, who: "Yours", pay: "A retainer, usually in three parts", safe: "12-month replacement guarantee" },
  { t: "Interim leadership", d: "An experienced leader to hold the role while you decide.", icon: "org", href: routes.interimLeadership, who: "Neither. They work on assignment", pay: "The days they work", safe: "Replaced free in the first two weeks" },
  { t: "Recruitment outsourcing (RPO)", d: "A recruiting team that works inside yours, under your brand.", icon: "people", href: routes.rpo, who: "Yours", pay: "A monthly or project fee", safe: "Targets in writing, reported every week" },
  { t: "Employer of Record", d: "Hire in a country where you have no company. We employ them.", icon: "globe", href: routes.employerOfRecord, who: "Ours", pay: "A monthly fee per person, plus employer costs", safe: "We handle a lawful exit" },
];

/* The finder. Contract and contract-to-hire share a page. */
const needs: Need[] = [
  { need: "Fill a permanent role", t: "Direct hire", d: "Three to five screened candidates. You pay a fee when someone starts.", href: routes.directHire },
  { need: "Add skills to a project", t: "Contract", d: "Skilled people for a fixed term. We employ them and run their payroll.", href: routes.contractStaffing },
  { need: "Try someone before I commit", t: "Contract-to-hire", d: "They start on contract, then move to your payroll if it works out.", href: routes.contractStaffing },
  { need: "Cover a busy season or leave", t: "Temporary staffing", d: "Extra people for days or weeks, on our payroll.", href: routes.temporaryStaffing },
  { need: "Hire a senior leader", t: "Executive search", d: "A confidential search for VP to C\u2011suite roles.", href: routes.executiveSearch },
  { need: "Fill a leadership gap now", t: "Interim leadership", d: "An experienced leader who holds the role while you decide.", href: routes.interimLeadership },
  { need: "Hire fifty people or more a year", t: "RPO", d: "A recruiting team that works inside yours, under your brand.", href: routes.rpo },
  { need: "Hire where we have no company", t: "Employer of Record", d: "You choose the person. We employ them in their country.", href: routes.employerOfRecord },
];

/* How long each kind of hire lasts, as columns of the chart: 1 days, 2 weeks,
   3 months, 4 for good. From the service pages' own descriptions. RPO and
   Employer of Record aren't about how long, so they sit under it. */
const spans: { t: string; d: string; from: number; to: number; href: string }[] = [
  { t: "Temporary staffing", d: "Peaks and leave cover", from: 1, to: 2, href: routes.temporaryStaffing },
  { t: "Interim leadership", d: "A leader until you decide", from: 2, to: 3, href: routes.interimLeadership },
  { t: "Contract", d: "A project", from: 3, to: 3, href: routes.contractStaffing },
  { t: "Contract-to-hire", d: "Try first, then keep", from: 3, to: 4, href: routes.contractStaffing },
  { t: "Direct hire", d: "Your own team", from: 4, to: 4, href: routes.directHire },
  { t: "Executive search", d: "Your leaders", from: 4, to: 4, href: routes.executiveSearch },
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

const guides = ["contract-vs-permanent", "employer-of-record", "bad-hire-cost"].flatMap((id) => articles.filter((a) => a.id === id));
const quotes = testimonials.filter((t) => /^(Technology|Professional)/.test(t.badge));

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

      {/* ── HERO ── the promise on the left, the finder on the right. */}
      <header className="page-hero inv svx-hero">
        <div className="svx-hero-in">
          <div>
            <Eyebrow>Staffing services</Eyebrow>
            <h1 className="gs">Staffing for every role, <em>at every level.</em></h1>
            <p className="lead gs">For good, for a project, or for a busy month. One partner helps you choose, and runs the search.</p>
            <div className="svx-btns gs">
              <button type="button" className="btn btn-prim" data-hire>Submit a brief <Arrow /></button>
              <a className="btn btn-ghost" href="#services">See all seven</a>
            </div>
            <p className="svx-proof gs"><b>{firm.hiresPlaced}</b> hires placed since {firm.foundedYear}</p>
          </div>
          <ServiceFinder needs={needs} />
        </div>
      </header>

      <section className="sec-logos" aria-label="Trusted by teams including">
        <div className="clients-label">Trusted by teams including</div>
        <LogoMarquee />
      </section>

      {/* ── HOW LONG ── the chart. */}
      <section className="section lt sec-roles sec-gap" id="how-long">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>Where to start</Eyebrow><h2 className="section-h2 gs sec-h">How long do you <em>need them?</em></h2></div>
            <p className="gs">That one answer rules out most of the list. Pick the one that fits, and see how it works.</p>
          </div>
          <div className="svx-chart gs">
            <div className="svx-cols" aria-hidden="true"><span>Days</span><span>Weeks</span><span>Months</span><span>For good</span></div>
            <ul>
              {spans.map((x) => (
                <li key={x.t}><Link href={x.href} className={x.to === 4 ? "keep" : ""} style={{ gridColumn: `${x.from} / ${x.to + 1}` }}>
                  <span><b>{x.t}</b><i>{x.d}</i><span className="svx-sr">{x.from === 4 ? "For good" : `${["Days", "Weeks", "Months"][x.from - 1]}${x.to > x.from ? ` to ${["weeks", "months", "for good"][x.to - 2]}` : ""}`}</span></span><Arrow />
                </Link></li>
              ))}
            </ul>
          </div>
          <div className="svx-two gs">
            <p><b>Hiring many people?</b> <Link href={routes.rpo}>RPO</Link> puts a recruiting team inside yours. It usually makes sense from about fifty hires a year.</p>
            <p><b>No company in that country?</b> <Link href={routes.employerOfRecord}>Employer of Record</Link> lets you hire there. We employ the person for you.</p>
          </div>
        </div>
      </section>

      {/* ── THE SEVEN ── one row each, with its terms. */}
      <section className="section lt probs sec-gap" id="services">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>All services</Eyebrow><h2 className="section-h2 gs sec-h">Seven services, <em>and their terms.</em></h2></div>
            <p className="gs">Whose payroll they&rsquo;re on, what you pay for, and what happens if it doesn&rsquo;t work out.</p>
          </div>
          <ul className="svx-rows">
            {services.map((s) => (
              <li className="gs" key={s.t}>
                <Link href={s.href}>
                  <span className="svx-i"><RoleIcon name={s.icon} /></span>
                  <div className="svx-r-t"><h3>{s.t}</h3><p>{s.d}</p></div>
                  <dl>
                    <div><dt>Payroll</dt><dd>{s.who}</dd></div>
                    <div><dt>You pay for</dt><dd>{s.pay}</dd></div>
                    <div><dt>If it doesn&rsquo;t work out</dt><dd>{s.safe}</dd></div>
                  </dl>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── HOW WE WORK ── the homepage's timeline. */}
      <section className="section inv svx-work" id="how-a-search-runs">
        <div className="wrap">
          <div className="apr-head">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="section-h2 gs">We do the work. <em>You make the choice.</em></h2>
            <p className="apr-lead gs">The same partner stays with you from the brief to the first day, whichever service you choose.</p>
          </div>
          <ProcessTimeline steps={steps} label="Step" chip="Your part" />
          <ul className="svx-vows">
            <li className="gs"><b>A date, in writing</b>Agreed on the first call. If it has to move, you hear from us early.</li>
            <li className="gs"><b>A short list</b>Three to five candidates for a permanent role, each with written notes.</li>
            <li className="gs"><b>An honest answer</b>If a smaller service is enough, we&rsquo;ll tell you.</li>
          </ul>
        </div>
      </section>

      {/* ── CLIENTS ── two real quotes, side by side. */}
      <section className="section lt sec-roles svx-said" aria-label="What clients say">
        <div className="wrap">
          {quotes.map((q) => (
            <figure className="gs" key={q.name}><blockquote>&ldquo;{q.quote}&rdquo;</blockquote><figcaption><b>{q.name}</b>{q.role}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className="gd inv">
        <div className="gd-inner">
          <div className="gd-card">
            <div className="gd-map gs"><GlobeCanvas /></div>
            <div className="gd-info gs">
              <Eyebrow>Where we work</Eyebrow>
              <h2>Four countries, ten industries, <em>one contract.</em></h2>
              <p className="gd-lead">We recruit in {marketsSentence()}, from {numberWord(offices.length)} offices in {numberWord(new Set(offices.map((o) => o.country)).size)} countries.</p>
              <ul className="svx-pills">
                {practices.map((p) => <li key={p.id}><Link href={industryHref(p.id)}>{p.navLabel.replace("defence", "defense")}</Link></li>)}
              </ul>
              <Link className="gd-browse" href={`${routes.about}#offices`}>See our offices <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section lt probs sec-gap">
        <div className="wrap">
          <div className="svx-head">
            <div><Eyebrow>Guides</Eyebrow><h2 className="section-h2 gs sec-h">Read this <em>before you decide.</em></h2></div>
            <Link className="ind-row-all gs" href={routes.resources}>All guides <Arrow /></Link>
          </div>
          <ul className="svx-guides">
            {guides.map((a) => (
              <li className="gs" key={a.id}>
                <Link href={articleHref(a.id)}>
                  {a.image && <img src={a.image.src} alt="" loading="lazy" />}
                  <span className="svx-g-b"><span className="svx-g-m">{a.categoryLabel} · {a.readTime}</span><h3>{a.title}</h3><p>{a.dek}</p></span>
                </Link>
              </li>
            ))}
          </ul>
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
