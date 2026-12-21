import Link from "next/link";
import type { Metadata } from "next";
import LogoMarquee from "@/components/LogoMarquee";
import { routes } from "@/lib/routes";
import {
  Arrow,
  SmallArrow,
  breadcrumbJsonLd,
  SwhySection,
  Proc2Section,
  IndustriesGrid2Section,
  FaqSection,
  CtaSection,
} from "../_components/shared";
import RpoModelsTabs from "./RpoModelsTabs";
import { ogBase } from "@/lib/og";

export const metadata: Metadata = {
  title: "RPO — Recruitment Process Outsourcing | Rivago Infotech",
  description:
    "Rivago RPO embeds a dedicated recruiting team inside your business — owning talent strategy, sourcing, screening, onboarding and reporting. Enterprise, project-based and hybrid RPO models across the US, Canada, the UAE and India.",
  alternates: { canonical: "https://rivagoinfotech.com/services/rpo" },
  openGraph: {
    ...ogBase,
    title: "RPO — Recruitment Process Outsourcing | Rivago Infotech",
    description: "An embedded recruiting team that owns talent strategy, sourcing, screening, onboarding and reporting — enterprise, project-based and hybrid RPO models.",
    url: "https://rivagoinfotech.com/services/rpo",
  },
};

const crumbs = [{ label: "Home", href: routes.home }, { label: "Services", href: routes.services }, { label: "Recruitment Process Outsourcing" }];

const svgIco = (path: string) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" dangerouslySetInnerHTML={{ __html: path }} />
);

const insights = [
  { gradient: "linear-gradient(135deg,#0F2A1B,#0A7040)", cat: "Playbook", title: "When RPO beats an in-house TA team", desc: "The three signals that tell you it is time to outsource the function, not just the roles.", meta: "7 min read" },
  { gradient: "linear-gradient(135deg,#12332A,#00A882)", cat: "Metrics", title: "The four numbers every RPO should report", desc: "Fill time, cost per hire, quality of hire and retention — and how to hold a partner to them.", meta: "6 min read" },
  { gradient: "linear-gradient(135deg,#0B1F14,#3DFF87)", cat: "Scaling", title: "Standing up a hiring engine in three weeks", desc: "How an embedded pod goes from kickoff to first placements without breaking your brand.", meta: "9 min read" },
];

export default function RpoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }} />

      <header className="svh inv">
        <div className="svh-inner">
          <div className="svh-eyb gs"><span className="dot"></span>Recruitment Process Outsourcing</div>
          <h1 className="gs">Your recruiting engine,<br /><em>running at full speed.</em></h1>
          <p className="gs">We embed a dedicated recruiting team inside your business — owning strategy, sourcing, screening, onboarding and reporting. Enterprise hiring power, measurable results, none of the overhead.</p>
          <div className="svh-cta gs">
            <button type="button" className="btn btn-prim" data-hire>Book a strategy call <Arrow /></button>
            <Link className="btn btn-ghost" href={routes.resources}>Read our hiring guides</Link>
          </div>
        </div>
      </header>

      <section className="clients-sec">
        <div className="clients-label">Recruiting teams we run for</div>
        <LogoMarquee />
      </section>

      <SwhySection
        heading={<>An RPO partner that owns<br />the <em>outcome.</em></>}
        lead="Others hand you coordinators and a dashboard. We embed senior recruiters who own the whole lifecycle — and report on what matters: fill time, cost per hire, and who is still there a year on."
        /* Was "40% faster time-to-fill", "30% lower cost-per-hire", "92%
           hiring-manager CSAT" and "600+ placements". The first three are
           exactly the numbers this page then promises to MEASURE for a client
           — quoting them as achieved before any program has run is the one
           claim an RPO buyer will check first. The fourth contradicted
           `firm.hiresPlaced` (500+ across the whole firm) in lib/routes.ts.
           Each tile now states how the program is run, which is what a buyer
           is choosing between at this point on the page. */
        numsr={[
          { v: "One team", t: true, title: "Owns the program", desc: "Strategy, pipeline and delivery — not a queue of tickets." },
          { v: "Weekly", t: true, title: "Reporting, in writing", desc: "Fill time, cost per hire and quality of hire." },
          { v: "Your brand", t: true, title: "Not ours", desc: "Your careers page, your voice, your candidate experience." },
          { v: "90", sup: "d", title: "Tracked past the offer", desc: "First-90-days check-ins and retention monitoring." },
        ]}
        cards={[
          { title: "We own the program", desc: "Strategy, pipeline and delivery run through one accountable Rivago team — not a queue of tickets and a self-serve tool.", icon: svgIco('<path d="M3 8l8-4 8 4v6l-8 4-8-4z" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 10v3l4 2 4-2v-3" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/>') },
          { title: "Senior recruiters, your brand", desc: "Embedded specialists work as an extension of your team — your careers page, your voice, your candidate experience.", icon: svgIco('<path d="M11 2l2.2 4.4 4.8.7-3.5 3.4.8 4.8L11 13l-4.3 2.3.8-4.8L4 7.1l4.8-.7z" stroke="var(--accent)" stroke-width="1.4" stroke-linejoin="round"/>') },
          { title: "Measured on retention", desc: "Accountability doesn't end at the offer. We track first-90-days, retention and hiring-manager satisfaction — and optimise against them.", icon: svgIco('<path d="M3 18h16M5 18V9M9 18V6M13 18v-8M17 18V8" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>') },
          { title: "Scale up or down", desc: "Ramp for a growth phase, wind down after it. Enterprise, project or hybrid — the model flexes to your hiring plan.", icon: svgIco('<path d="M4 11h6l-2-2M4 11l4 2M18 11h-6l2-2M18 11l-4 2" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>') },
        ]}
      />

      {/* WHAT IS RPO */}
      <section className="section">
        <div className="wrap">
          <div className="gs">
            <div className="eyebrow ew-light" style={{ marginBottom: 20, display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>What is RPO?</div>
            <h2 className="section-h2" style={{ color: "var(--text)", maxWidth: 720 }}>Not another agency.<br />An <em>owned program.</em></h2>
            <p style={{ color: "var(--text2)", maxWidth: 560, marginTop: 18, fontSize: "var(--fz5)", fontWeight: 400, lineHeight: 1.7 }}>Agencies sell candidates. RPO gives you the whole hiring engine — and owns the outcome.</p>
          </div>
          <div className="wir-grid">
            <div className="wir-card gs">
              <span className="wir-tag">Traditional staffing</span>
              <h3>You run the pipeline.</h3>
              <div className="wir-flow"><span className="wir-step">Source</span><span className="wir-arrow">→</span><span className="wir-step">Screen</span><span className="wir-arrow">→</span><span className="wir-step">Place</span></div>
              <p>Your team owns the strategy and runs the pipeline. A staffing partner sources and places the individual roles you bring them — and the relationship ends at the offer letter.</p>
            </div>
            <div className="wir-card hi gs">
              <span className="wir-tag">RPO with Rivago</span>
              <h3>We run the program.</h3>
              <div className="wir-flow"><span className="wir-step">Source</span><span className="wir-arrow">→</span><span className="wir-step">Screen</span><span className="wir-arrow">→</span><span className="wir-step">Onboard</span><span className="wir-arrow">→</span><span className="wir-step">Track</span><span className="wir-arrow">→</span><span className="wir-step">Report</span></div>
              <p>We own the strategy and run the program end to end. <strong>Accountability runs through retention and performance, not just offers</strong> — with weekly reporting on the metrics that matter.</p>
            </div>
          </div>
        </div>
      </section>

      {/* RPO MODELS */}
      <section className="section alt">
        <div className="wrap">
          <div className="gs">
            <div className="eyebrow ew-light" style={{ marginBottom: 20, display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>RPO models</div>
            <h2 className="section-h2" style={{ color: "var(--text)", maxWidth: 720 }}>One partner,<br />three <em>ways to engage.</em></h2>
          </div>
          <RpoModelsTabs />
        </div>
      </section>

      <Proc2Section
        eyebrowText="How it works"
        heading={<>How an RPO program<br />actually <em>runs.</em></>}
        lead="Five stages, one accountable team. Enterprise, Project and Hybrid all run the same lifecycle, with the same rigor."
        footText="One team owns all of them."
        stages={[
          { day: "Ongoing", title: "Strategy & sourcing", desc: "Talent strategy, market mapping, and the recruiter network behind every fill.", deliverValue: "Talent strategy" },
          { day: "Per role", title: "Screening & assessment", desc: "Industry-specialized vetting, structured interviews, references, and skills checks.", deliverValue: "Vetted shortlists" },
          { day: "Offer stage", title: "Selection & onboarding", desc: "Offer support, hiring-manager handoff, and ramp tracking through the first 30 days.", deliverValue: "Onboarded hires" },
          { day: "First 90 days", title: "Performance tracking", desc: "First-90-days check-ins, retention monitoring, and hiring-manager satisfaction surveys.", deliverValue: "Retention data" },
          { day: "Weekly", title: "Reporting & optimization", desc: "Weekly reporting on fill time, cost per hire, and quality of hire — with continuous tuning.", deliverValue: "Weekly reports", done: true },
        ]}
      />

      <IndustriesGrid2Section
        heading={<>RPO programs across<br /><em>every sector we serve.</em></>}
        sub="Recruiters who live in your market — they know the titles, the pay bands and where the talent hides."
      />

      {/* THE CUSTOMER-STORY BAND STOOD HERE. It carried a quote from
          "Daniel K., VP People · US technology scale-up" about scaling from
          200 to 600 people, beside three figures: 240 hires in 12 months, 44%
          faster time-to-fill, three weeks to a live embedded team.

          No such program was run and none of the figures were measured.
          Removed with the customer-story bands on the other six service
          pages, the nine "Client story" cards on /services and the nine case
          studies on /resources — one decision, applied consistently: Rivago
          does not yet have a client who has signed off on a published
          engagement. When one does, this is the right place for it. */}

      {/* INSIGHTS */}
      <section className="section alt">
        <div className="wrap">
          <div className="gs" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 30, flexWrap: "wrap" }}>
            <div>
              <div className="eyebrow ew-light" style={{ marginBottom: 20, display: "inline-flex", alignItems: "center", gap: 7 }}><span className="eyebrow-dot"></span>Insights</div>
              <h2 className="section-h2" style={{ color: "var(--text)", maxWidth: 720, marginBottom: 0 }}>RPO, <em>in practice.</em></h2>
            </div>
            <Link href={routes.resources} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--accent)", fontSize: "var(--fz3)", fontWeight: 500, textDecoration: "none", whiteSpace: "nowrap" }}>Read the blog <SmallArrow /></Link>
          </div>
          <div className="ins-grid">
            {insights.map((p) => (
              <Link className="ins-card gs" href={routes.resources} key={p.title}>
                <div className="ins-img" style={{ background: p.gradient }}><span className="ins-cat">{p.cat}</span></div>
                <div className="ins-body"><h3>{p.title}</h3><p>{p.desc}</p><div className="ins-meta">{p.meta}</div></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection
        heading={<>RPO, <em>without the sales gloss.</em></>}
        items={[
          { q: "At what hiring volume does RPO actually beat contingent recruiting?", a: "Roughly fifty or more hires a year on an ongoing basis, or any time-boxed project with a defined hire count. Below that, contingent direct hire is usually cheaper and we will say so. We would rather scope you into the right model than sell a programme you do not need." },
          { q: "How is RPO priced, and what is included?", a: "Enterprise RPO is a fixed monthly fee scoped to volume and outcomes. Project RPO is a project fee tied to milestones and hire targets. Hybrid is a baseline fee plus per-hire surge pricing. All include sourcing, screening, scheduling, offer management and reporting — technology and assessment licences are quoted separately if you want them." },
          { q: "Do we lose control of hiring decisions or our employer brand?", a: "No. Every hiring decision remains yours, and the team works under your brand, in your ATS, following your process. What transfers is accountability for the metrics: time-to-fill, cost per hire, quality of hire and retention — reported weekly, not quarterly." },
          { q: "What service levels do you commit to contractually?", a: "Time-to-shortlist, time-to-fill, submittal-to-interview ratio, offer-accept rate and hiring-manager satisfaction. Targets are agreed during scoping, written into the agreement, and reported against every week. Where we miss, the report says so." },
          { q: "What happens to the programme if we want to exit?", a: "There is a defined transition-out period with a documented handover: live requisitions, candidate pipelines, process documentation and market intelligence transfer to you. Notice terms are symmetrical, and we do not hold your pipeline hostage." },
          { q: "Can RPO cover more than one country?", a: "Yes. Rivago runs programmes across the United States, Canada, the UAE and India on a single contract, with local partners handling in-country compensation, regulation and work authorisation, and one central team reporting to you." },
        ]}
      />

      <CtaSection
        heading={<>Bring us the program.<br /><em>We&apos;ll bring the team that owns it.</em></>}
        sub="A 30-minute strategy call with a senior partner — we review your hiring plan, propose an RPO model and quote a realistic ramp. No cost, no obligation."
        primary={{ label: "Book a strategy call", hire: true }}
        secondary={{ label: "Read our hiring guides", href: routes.resources }}
      />
    </>
  );
}
