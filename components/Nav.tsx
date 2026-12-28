"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { routes, industryHref } from "@/lib/routes";

/** Routes whose page is a light/cream canvas from y=0 (no dark hero) — nav must render
 * permanently solid with dark-on-cream colors here, matching the source design. */
const CREAM_NAV_PREFIXES = ["/resources", "/open-positions", "/view-jobs/role"];

/** Routes that render their own standalone header and must not get the global nav at all.
 * Exact match only — "/view-jobs/role" is a normal cream page and keeps the global nav. */
const NO_NAV_ROUTES = ["/view-jobs"];

/* Routes whose first band is dark — see the note at isDarkHeroPage. "/"
   is matched exactly; the rest also cover their children, which is what
   carries /services to all seven service pages. */
const DARK_HERO_PREFIXES = [
  routes.home,
  routes.about,
  routes.services,
  routes.industries,
  routes.hireTalent,
  routes.career,
  routes.contactUs,
];

const Chevron = () => (
  <svg aria-hidden="true" className="caret" viewBox="0 0 8 8" fill="none">
    <path d="M1.5 3l2.5 2.5L6.5 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Arrow = () => (
  <svg aria-hidden="true" className="mm-arrow" width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M2 5.5h6M5.5 2.5l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CircleIco = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

type MMKey = "services" | "industries" | "about" | "careers";

const serviceLinks = [
  { href: routes.services, title: "Staffing Solutions", desc: "Every way we put the right people in place — start here" },
  { href: routes.directHire, title: "Direct Hire", desc: "Permanent placements with a 90-day replacement guarantee" },
  { href: routes.contractStaffing, title: "Contract Staffing", desc: "Flexible contract and contract-to-hire, compliance handled", tag: "Popular" },
  { href: routes.temporaryStaffing, title: "Temporary Staffing", desc: "On-demand professionals for peaks, seasons and leave cover" },
];
const specialistLinks = [
  { href: routes.rpo, title: "Recruitment Process Outsourcing", desc: "Embedded talent function — we run your TA team" },
  { href: routes.executiveSearch, title: "Executive Search", desc: "Confidential VP- and C-suite searches, on retainer", tag: "Retained" },
  { href: routes.interimLeadership, title: "Interim & Fractional Leadership", desc: "Fractional and interim executives, ready on day one" },
  { href: routes.employerOfRecord, title: "Employer of Record", desc: "Hire anywhere, compliantly — we become the legal employer" },
];
const industryLinks = [
  { icon: "💻", title: "Technology", desc: "Engineering · Cloud · Data · Product", href: industryHref("technology") },
  { icon: "🏦", title: "Finance & Banking", desc: "Risk · Compliance · FP&A · Treasury", href: industryHref("finance") },
  { icon: "🏥", title: "Healthcare", desc: "Clinical · Pharma · Allied health", href: industryHref("healthcare") },
  { icon: "⚖️", title: "Legal", desc: "In-house · Contracts · Compliance", href: industryHref("legal") },
  { icon: "📈", title: "Sales & Marketing", desc: "Sales · Growth · Brand · CX", href: industryHref("sales") },
  { icon: "🏭", title: "Operations", desc: "Supply chain · Procurement · Logistics", href: industryHref("supply") },
  { icon: "👥", title: "Human Resources", desc: "HR BP · TA · L&D · Reward", href: industryHref("people") },
  { icon: "🏗️", title: "Engineering", desc: "Civil · Mechanical · Energy", href: routes.industries },
];

const mobileSections: { title: string; href?: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Services",
    links: [
      { href: routes.services, label: "Staffing Solutions" },
      { href: routes.directHire, label: "Direct Hire" },
      { href: routes.contractStaffing, label: "Contract Staffing" },
      { href: routes.temporaryStaffing, label: "Temporary Staffing" },
      { href: routes.rpo, label: "Recruitment Process Outsourcing" },
      { href: routes.executiveSearch, label: "Executive Search" },
      { href: routes.interimLeadership, label: "Interim & Fractional Leadership" },
      { href: routes.employerOfRecord, label: "Employer of Record" },
    ],
  },
  {
    title: "Industries",
    links: [
      { href: industryHref("technology"), label: "Technology" },
      { href: industryHref("finance"), label: "Finance & Banking" },
      { href: industryHref("healthcare"), label: "Healthcare" },
      { href: industryHref("legal"), label: "Legal" },
      { href: industryHref("sales"), label: "Sales & Marketing" },
      { href: industryHref("supply"), label: "Operations" },
      { href: industryHref("people"), label: "Human Resources" },
      { href: routes.industries, label: "Engineering" },
    ],
  },
  { title: "Resources", href: routes.resources, links: [] },
  {
    title: "About",
    links: [
      { href: routes.about, label: "Our story" },
      { href: routes.about, label: "Offices" },
      { href: routes.contactUs, label: "Contact" },
    ],
  },
  {
    title: "Careers",
    links: [
      { href: routes.searchJobs, label: "Search Jobs" },
      { href: routes.career, label: "Work at Rivago" },
    ],
  },
];

export default function Nav() {
  const pathname = usePathname();
  const isCreamPage = CREAM_NAV_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/") || pathname.startsWith(p + "?"));
  /* Pages that open on a dark band, so the nav inverts and floats over the
     hero instead of sitting on it as a white bar. Same mechanism as the
     cream pages above.

     This was `pathname === routes.home`. Every one of the routes below has
     a dark opening band and none of them got the treatment: measured at the
     pixel twenty below the nav, /about is rgb(2,7,2), /industries,
     /hire-talent, /career and /contact-us are rgb(3,12,5), /services and
     all seven service pages rgb(7,32,16). Each was rendering an opaque
     white bar over a near-black hero.

     Prefix-matched rather than listed one by one so a new service page
     inherits it. Kept as a list rather than measured at runtime because the
     nav paints before the band does — a first frame with the wrong
     treatment is exactly the flash this is meant to avoid. If a page's
     opening band changes, its entry changes with it. */
  const isDarkHeroPage = DARK_HERO_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
  const [solid, setSolid] = useState(false);
  const [openKey, setOpenKey] = useState<MMKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSectionOpen, setMobileSectionOpen] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /* A finger has no "leave": the mouse events a tap imitates can fire one as
     the bar changes shape, which shut the panel the tap had just opened. So
     after a touch, only a tap outside the bar closes it. */
  const touch = useRef(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpenKey(null);
    setMobileOpen(false);
    setMobileSectionOpen(null);
  }

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("theme-cream-nav", isCreamPage);
    return () => {
      document.body.classList.remove("theme-cream-nav");
    };
  }, [isCreamPage]);

  useEffect(() => {
    document.body.classList.toggle("theme-dark-nav", isDarkHeroPage);
    return () => {
      document.body.classList.remove("theme-dark-nav");
    };
  }, [isDarkHeroPage]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth > 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  useEffect(() => {
    if (!openKey) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("#nav")) setOpenKey(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openKey]);

  if (NO_NAV_ROUTES.some((p) => pathname === p)) return null;

  function show(key: MMKey) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenKey(key);
  }
  /* 220ms, up from 140: enough for a pointer taking a diagonal line from a
     trigger to the far side of its panel. The gap straight below each
     trigger is covered by .mm::after, so this only matters off-axis. */
  function scheduleHide() {
    if (touch.current) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenKey(null), 220);
  }
  function cancelHide() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  /* On the dark-hero page the bar starts transparent and only fills once
     scrolled — that morph is the point. Opening a mega-menu still fills
     it, because a menu panel needs a ground to sit on. */
  const navSolid = isCreamPage || solid || openKey !== null;

  return (
    <>
      <nav id="nav" className={navSolid ? "solid" : ""} onPointerOver={(e) => { touch.current = e.pointerType === "touch"; }}>
        <Link className="logo" href={routes.home}>
          <div className="logo-mark">R</div>Rivago<span className="logo-sub"> Infotech</span>
        </Link>
        <div className="nav-mid" id="navMid" onMouseLeave={scheduleHide}>
          {/* Services only opens its panel: the firm asked for it not to be a
              link. Staffing Solutions (/services) is the panel's first item. */}
          <button type="button" className={`nl${openKey === "services" ? " active-mm" : ""}`} aria-expanded={openKey === "services"} onMouseEnter={() => show("services")} onFocus={() => show("services")} onClick={() => show("services")}>
            Services <Chevron />
          </button>
          <Link className={`nl${openKey === "industries" ? " active-mm" : ""}`} href={routes.industries} aria-expanded={openKey === "industries"} onMouseEnter={() => show("industries")} onFocus={() => show("industries")}>
            Industries <Chevron />
          </Link>
          <Link className="nl" href={routes.resources}>
            Resources
          </Link>
          {/* ABOUT and CAREERS are one-column panels, and each lives in a
              wrapper with its own trigger so it is positioned against that
              trigger, not the screen.

              Careers used to be position:fixed at a left computed from the
              trigger's screen position. But opening any panel turns the bar
              solid, and the solid bar's backdrop-filter makes it the
              containing block for fixed children — so that screen x was
              applied inside the bar's box, and the panel landed shifted by
              the bar's own left edge (180px at 1440 once the bar floats in).
              Absolute inside the wrapper cannot drift, whatever the bar does. */}
          <div className="nl-wrap">
            <Link className={`nl${openKey === "about" ? " active-mm" : ""}`} href={routes.about} aria-expanded={openKey === "about"} onMouseEnter={() => show("about")} onFocus={() => show("about")}>
              About <Chevron />
            </Link>
            <div className={`mm mm-1col${openKey === "about" ? " open" : ""}`} onMouseEnter={cancelHide} onMouseLeave={scheduleHide}>
              <Link className="mm-link" href={`${routes.about}#story`}>
                <div className="mm-link-ico"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" /><path d="M8 5v3l2 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg></div>
                <div className="mm-link-body"><div className="mm-link-title">Our story <Arrow /></div><div className="mm-link-desc">Why we built Rivago and what we stand for</div></div>
              </Link>
              {/* Pointed at /about, the same place as "Our story". The
                  offices section has had id="offices" all along. */}
              <Link className="mm-link" href={`${routes.about}#offices`}>
                <div className="mm-link-ico"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5C5 1.5 3 4 3 7c0 4 5 7.5 5 7.5s5-3.5 5-7.5c0-3-2-5.5-5-5.5z" stroke="currentColor" strokeWidth="1.3" /><circle cx="8" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.3" /></svg></div>
                <div className="mm-link-body"><div className="mm-link-title">Offices <Arrow /></div><div className="mm-link-desc">Wilmington · Pune · Ayr</div></div>
              </Link>
              <Link className="mm-link" href={routes.contactUs}>
                <div className="mm-link-ico"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2.5" y="3" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" /><path d="M5 6h6M5 8.5h6M5 11h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg></div>
                <div className="mm-link-body"><div className="mm-link-title">Contact <Arrow /></div><div className="mm-link-desc">Talk to a partner across our three offices</div></div>
              </Link>
            </div>
          </div>
          <div className="nl-wrap">
            <Link className={`nl${openKey === "careers" ? " active-mm" : ""}`} href={routes.career} aria-expanded={openKey === "careers"} onMouseEnter={() => show("careers")} onFocus={() => show("careers")}>
              Careers <Chevron />
            </Link>
            <div className={`mm mm-1col${openKey === "careers" ? " open" : ""}`} onMouseEnter={cancelHide} onMouseLeave={scheduleHide}>
              <Link className="mm-link" href={routes.searchJobs}>
                <div className="mm-link-ico"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.5 5.5h11v8h-11z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /><path d="M6 5.5V4a1 1 0 011-1h2a1 1 0 011 1v1.5M2.5 9h11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg></div>
                <div className="mm-link-body"><div className="mm-link-title">Search Jobs <Arrow /></div><div className="mm-link-desc">Browse every open role across our offices</div></div>
              </Link>
              <Link className="mm-link" href={routes.career}>
                <div className="mm-link-ico"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.2" /><path d="M3 13.5c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg></div>
                <div className="mm-link-body"><div className="mm-link-title">Work at Rivago <Arrow /></div><div className="mm-link-desc">Life, values and how we run a desk</div></div>
              </Link>
            </div>
          </div>

          {/* SERVICES panel */}
          <div className={`mm mm-services${openKey === "services" ? " open" : ""}`} onMouseEnter={cancelHide} onMouseLeave={scheduleHide}>
            <div>
              <div className="mm-col-head">Staffing solutions</div>
              <div className="mm-cols">
                {serviceLinks.map((l) => (
                  <Link key={l.href} className="mm-link" href={l.href}>
                    <div className="mm-link-ico"><CircleIco /></div>
                    <div className="mm-link-body">
                      <div className="mm-link-title">{l.title} <Arrow /></div>
                      <div className="mm-link-desc">{l.desc}</div>
                    </div>
                    {l.tag && <span className="mm-link-tag">{l.tag}</span>}
                  </Link>
                ))}
              </div>
              <div className="mm-col-head" style={{ marginTop: 14 }}>Specialist services</div>
              <div className="mm-cols">
                {specialistLinks.map((l) => (
                  <Link key={l.href} className="mm-link" href={l.href}>
                    <div className="mm-link-ico"><CircleIco /></div>
                    <div className="mm-link-body">
                      <div className="mm-link-title">{l.title} <Arrow /></div>
                      <div className="mm-link-desc">{l.desc}</div>
                    </div>
                    {l.tag && <span className="mm-link-tag">{l.tag}</span>}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mm-promo">
              <div className="mm-promo-eyebrow">Featured</div>
              <div className="mm-promo-title">Book a <em>strategy call.</em></div>
              <div className="mm-promo-desc">30 minutes with a senior partner. We review open roles, propose a delivery plan and quote a realistic timeline — at no cost.</div>
              {/* A three-stat row stood here — "48h shortlist delivery",
                  "94% interview accept", "1,000+ placements a year". None was
                  measured, and this promo renders inside the mega menu on
                  every page, so it was the most-seen unevidenced claim on the
                  site. Removed rather than replaced: the promo reads fine on
                  its offer alone, and any figure put back here should be one
                  you would be comfortable being asked to prove. */}
              {/* One of five "Let's Talk" buttons (with the nav CTA, the mobile
                  menu CTA and two on /services). All five carry data-help and
                  open the "How can we help?" chooser — the same one the home
                  page's "Talk to an expert" buttons open — rather than going
                  straight to the hiring-brief form, because a visitor clicking
                  a nav button may be a candidate or an existing client, not
                  only someone with a role to fill. The chooser's first option
                  leads on to the brief form. */}
              <button type="button" className="mm-promo-btn" data-help>Let&apos;s Talk <svg aria-hidden="true" width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5h6M5.5 2.5l3 3-3 3" stroke="#030C05" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            </div>
          </div>

          {/* INDUSTRIES panel */}
          <div className={`mm mm-ind${openKey === "industries" ? " open" : ""}`} onMouseEnter={cancelHide} onMouseLeave={scheduleHide}>
            {industryLinks.map((l) => (
              <Link key={l.title} className="mm-link" href={l.href}>
                <div className="mm-link-ico">{l.icon}</div>
                <div className="mm-link-body">
                  <div className="mm-link-title">{l.title}</div>
                  <div className="mm-link-desc">{l.desc}</div>
                </div>
              </Link>
            ))}
            <div className="mm-ind-foot">
              <div className="mm-ind-foot-l">Need a sector we haven&apos;t listed? <strong>We probably staff it.</strong></div>
              <Link className="mm-ind-foot-link" href={routes.industries}>See all industries <Arrow /></Link>
            </div>
          </div>

        </div>
        <div className="nav-r">
          <button type="button" className="nav-burger" id="navBurger" aria-expanded={mobileOpen} aria-controls="mnav" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen((v) => !v)}>
            <span></span><span></span><span></span>
          </button>
          <Link className="btn-si" href={routes.signIn}>Sign in</Link>
          <button type="button" className="btn-cta" data-help>Let&apos;s Talk</button>
        </div>
      </nav>

      <div className={`mnav${mobileOpen ? " open" : ""}`} id="mnav" role="dialog" aria-modal="true" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) setMobileOpen(false); }}>
        <div className="mnav-panel">
          {mobileSections.map((sec) => (
            <div key={sec.title} className={`mnav-sec${mobileSectionOpen === sec.title ? " open" : ""}`}>
              {sec.links.length === 0 && sec.href ? (
                <Link className="mnav-top" href={sec.href} onClick={() => setMobileOpen(false)}>{sec.title}</Link>
              ) : (
                <>
                  <button
                    className="mnav-top"
                    type="button"
                    onClick={() => setMobileSectionOpen((cur) => (cur === sec.title ? null : sec.title))}
                  >
                    {sec.title}
                    <svg aria-hidden="true" className="cv" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <div className="mnav-sub" style={{ maxHeight: mobileSectionOpen === sec.title ? 999 : 0 }}>
                    {sec.links.map((l, i) => (
                      <Link key={`${l.href}-${i}`} href={l.href} onClick={() => setMobileOpen(false)}>{l.label}</Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
          <Link className="mnav-cta" href={routes.signIn} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--text)" }} onClick={() => setMobileOpen(false)}>Sign in</Link>
          <button type="button" className="mnav-cta" data-help onClick={() => setMobileOpen(false)}>Let&apos;s Talk</button>
        </div>
      </div>
    </>
  );
}
