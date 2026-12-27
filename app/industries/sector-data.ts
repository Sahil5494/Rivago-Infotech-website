import type { Criterion } from "@/components/CriteriaWheel";
import { routes } from "@/lib/routes";
import * as rich from "./sector-rich";

/* What the per-sector pages (/industries/[id]) add to the practice data in
   ./data.ts. Kept in its own file so the /industries hub, whose data and
   layout the client asked to keep as they were, is untouched by it.

   `jobDepts` maps a practice to the job board's `dept` values
   (app/view-jobs/jobs-data.ts), so a sector page can count and list its
   live roles and link to the board filtered to them.

   Aerospace, telecom and automotive have no roles on the board, so they get
   no departments; their role cards come from `rich.roles` instead and open
   the brief form. */
/* `placed` names who the placed-people row shows, in order. Names must match
   lib/placements.ts exactly. Every placement there is a technology hire, so
   only technology sets it.

   `title` / `lede` override the hub's wording on the sector page only. The
   hub's technology copy is about leadership searches; the sector page leads
   with the hands-on engineering hiring the board and the placements show,
   and keeps leadership as the second half of the sentence. */
/* `rich` turns on the longer sector page: why hiring in the sector is hard,
   why Rivago, and the search stages reworded for the sector. Written only
   from what the site already says or what the board shows — no figures that
   were not counted, no claim about speed or guarantees. The firm confirmed
   on 23 December 2026 that engineers complete a coding task, marked by a
   senior engineer, before a client meets them.
   Each "hard" card links to the firm's own article on that problem. */
export type SectorCard = { t: string; d: string; article?: string };
export type SectorRich = {
  /* Role cards for a practice with no jobs on the board. */
  roles?: { t: string; d: string; icon: string }[];
  /* One line under the "where hiring goes wrong" heading. */
  hardLede: string;
  hard: SectorCard[];
  /* Leadership searches, named in one line under the families. */
  leadership: string[];
  /* One answer per `hard` card, in the same order. */
  answers: { t: string; d: string }[];
  /* The seven criteria from the Industries page, in the same order, worded
     for this sector. Built only from what the firm has confirmed: the coding
     task and its reviewer, and the questions it asks engineers. */
  evaluate: { title: string; centre: string; lede: string[]; items: Criterion[] };
  /* The one-card summary under them. Each point repeats something the site
     already says elsewhere: the footer, the FAQ, the firm's search stages. */
  why: { t: string; points: [string, string][] };
  /* `mark` highlights a step and says why it matters; `you` is what the
     client does at it. */
  stepsLede: string;
  steps: { t: string; d: string; mark?: string; you: string; icon: Criterion["icon"] }[];
  /* The ways to hire in this sector, each linking to its service page. */
  ways: { t: string; d: string; href: string; icon: Criterion["icon"] }[];
  /* The closing card's icons: inner ring, outer ring. */
  orbit: readonly [string[], string[]];
  /* Where the sector has no client quote or named placements yet, the badge
     of the quote to show instead, under its own industry. */
  quoteFrom?: string;
  /* What a company hiring in this sector asks first; the terms follow. */
  faq: { q: string; a: string }[];
};

export const sectorExtras: Record<string, {
  jobDepts: readonly string[];
  /* What the page calls the practice, where the hub's label doesn't read
     well in a sentence. */
  name?: string;
  placed?: string[];
  title: { top: string; em: string };
  lede: string;
  /* What search results show, where the page's own words are not what people search for. */
  seo: { title: string; description: string };
  rich: SectorRich;
}> = {
  technology: {
    placed: [
      "Hariprasad Thalisetti", "Vamsi Krishna Tetali", "Sri Chakra Manas", "Ravikiran Yadava",
      "Varun Singh", "Aravindhan Kumar", "Aditya Anandesi", "Venu Saraf",
    ],
    rich: {
      hardLede: "Most technology searches don\u2019t fail for lack of candidates. They fail at one of these four points.",
      hard: [
        {
          t: "The best engineers aren\u2019t looking",
          d: "Strong engineers already have jobs. A posting mostly reaches people who are applying to everything.",
          article: "anti-portal",
        },
        {
          t: "A CV lists tools, not depth",
          d: "A keyword match finds anyone who has touched a tool, not the people who ran it in production.",
          article: "skills-based-hiring",
        },
        {
          t: "Slow interviews lose people",
          d: "Good engineers rarely have one process running. Every extra round gives a faster offer time to land.",
          article: "interview-rounds",
        },
        {
          t: "The wrong engagement type",
          d: "Hire permanently for a six-month project, or on contract for a core role, and the right people say no before the search starts.",
          article: "contract-vs-permanent",
        },
      ],
      leadership: ["VP / SVP of Engineering", "CTO", "Director of Platform / SRE", "Head of Security", "Head of AI / ML Platform"],
      /* "We settle it first" was confirmed by the firm on 21 December 2026. */
      answers: [
        { t: "We go to them", d: "Your partner builds the list from their own network and the teams working on the same stack, not from a job-board pull." },
        { t: "We ask, then we test", d: "We screen every candidate on what they have built and owned. Engineers also complete a coding task before you meet them." },
        { t: "We keep it moving", d: "We schedule the interviews and collect feedback after every round, so a good candidate isn\u2019t left waiting." },
        { t: "We settle it first", d: "Contract, contract-to-hire or permanent is decided with you at the brief, by the same partner who runs the search." },
      ],
      why: {
        t: "One partner runs your search, from the brief to the signed offer.",
        points: [
          ["A short list, not a pile of CVs", "Three to five candidates, each with written notes on why we recommend them."],
          ["We carry the contractor paperwork", "We hold the contract and run payroll, tax and worker classification."],
          ["You see the first profiles early", "So we can correct the brief before the shortlist is set."],
        ],
      },
      evaluate: {
        title: "an engineer.",
        centre: "Your next engineer",
        lede: [
          "We look at the same seven things in every industry. For engineers, we want to know what they built, which part was theirs, and whether they ran it in production.",
          "We also ask about the hard part of their own job: an outage they handled, a model after it went live, or what they chose not to automate.",
        ],
        items: [
          { t: "Technical competency", d: "A coding task, reviewed by a senior engineer before you meet them.", icon: "checklist" },
          { t: "Industry experience", d: "What they\u2019ve run in production, and how close it is to yours.", icon: "briefcase" },
          { t: "Business understanding", d: "Which risk they fixed first, and why it mattered to the business.", icon: "chart" },
          { t: "Career progression", d: "What they built in each role, and which part was theirs.", icon: "steps" },
          { t: "Leadership capability", d: "How they\u2019ve led engineers or projects, where the role calls for it.", icon: "flag" },
          { t: "Communication skills", d: "How clearly they explain what broke and how they fixed it.", icon: "speech" },
          { t: "Organizational fit", d: "How they like to work, and how your engineers work.", icon: "overlap" },
        ],
      },
      stepsLede: "One partner looks after your search from start to finish. Here\u2019s what we do at each step, and what we need from you.",
      steps: [
        { t: "Agree the scorecard", d: "We agree the stack, level and must-haves with you before we search.", you: "One sixty-minute call with your hiring manager.", icon: "checklist" },
        { t: "Build the first list", d: "Your partner approaches engineers who fit, and shows you the first profiles early.", you: "Look at those profiles and tell us what to correct.", icon: "pool" },
        { t: "Coding task", d: "Every engineer completes one before you meet them.", mark: "Reviewed by a senior engineer", you: "Nothing. You only meet the engineers who pass.", icon: "code" },
        { t: "Meet the shortlist", d: "We schedule the interviews and gather feedback after every round.", you: "Interview the engineers and choose who to hire.", icon: "speech" },
        { t: "Offer to start date", d: "We handle the offer and any counter-offer, through to the day they start.", you: "Approve the offer and welcome them on day one.", icon: "flag" },
      ],
      orbit: [["backend", "ai", "security"], ["data", "cloud", "frontend", "product", "qa"]],
      ways: [
        { t: "Contract", d: "Engineers for a fixed term. We employ them and run their payroll.", href: routes.contractStaffing, icon: "briefcase" },
        { t: "Contract-to-hire", d: "They start on contract, then move to your payroll if it works out.", href: routes.contractStaffing, icon: "steps" },
        { t: "Full-time", d: "Permanent engineers, on a fee you pay only when you hire.", href: routes.directHire, icon: "flag" },
        { t: "Hiring at volume", d: "A dedicated recruiting team that works under your brand.", href: routes.rpo, icon: "pool" },
      ],
      faq: [
        { q: "What do we actually get for each role?", a: "Three to five candidates, not thirty. Each one is screened against a scorecard you signed off, and comes with written notes on why we recommend them. If the first shortlist isn\u2019t right, we correct the brief and go again instead of sending more CVs." },
        { q: "Can you hire a whole team, not just one engineer?", a: "Yes. For a project, we can set up and run a contract team for you, with one contract and one point of contact. For steady hiring at volume, a dedicated team can work under your brand and in your own hiring system." },
        { q: "Who owns the code they write?", a: "A permanent hire is your employee, so your own contract covers it. If we employ someone for you as Employer of Record, ownership passes to your company through the employment contract and the service agreement." },
      ],
    },
    title: { top: "Engineers who build,", em: "not CVs that match." },
    lede: "We find, test and place full-stack, data, cloud, AI and QA engineers. On contract, contract-to-hire or permanent terms, with one partner from start to finish.",
    seo: {
      title: "IT & Technology Staffing in the US and Canada | Rivago",
      description: "IT staffing for full-stack, data, cloud, AI, QA and security engineers in the US and Canada. Contract, contract-to-hire or permanent. Every engineer is tested first.",
    },
    jobDepts: ["Technology", "Product", "Design"],
  },
  /* The licensing lines repeat what the site already says: the practice's own
     lede (raised at the brief, not the offer), Services ("Licensure verified,
     checked before a candidate reaches you") and the UAE licensing article.
     The firm confirmed on 27 December 2026 that it checks licenses in the US
     and Canada too, before a client meets a candidate. */
  healthcare: {
    title: { top: "Healthcare hires", em: "who can actually start." },
    lede: "We find and place nursing, clinical research, regulatory and quality people. Licenses come up at the brief, not after the offer.",
    seo: {
      title: "Healthcare Staffing in the US, Canada and UAE | Rivago",
      description: "Healthcare staffing for nursing, clinical research, clinical data, regulatory and quality roles in the US, Canada and the UAE. Contract, contract-to-hire or permanent.",
    },
    rich: {
      hardLede: "Healthcare searches usually go wrong in one of these four places.",
      hard: [
        { t: "The license isn\u2019t ready", d: "A strong candidate can accept your offer and still not be allowed to start work.", article: "uae-licensing" },
        { t: "Good clinicians aren\u2019t applying", d: "They already have jobs, and little time to look. A posting reaches the few who are searching.", article: "anti-portal" },
        { t: "One title, many jobs", d: "A nurse manager in a hospital and one in a small clinic do very different work.", article: "job-brief" },
        { t: "Slow decisions leave a gap", d: "Each extra interview round is more time with a shift or a study uncovered.", article: "interview-rounds" },
      ],
      leadership: ["Chief Medical Officer", "Chief Nursing Officer", "Director of Clinical Operations", "VP of Regulatory Affairs", "Head of Quality"],
      answers: [
        { t: "We raise it first", d: "We go through licenses and credentials with you at the brief, so the start date you plan for is a real one." },
        { t: "We go to them", d: "Your partner builds the list from their own network and approaches people directly, not from a job-board pull." },
        { t: "We define the job first", d: "We agree the setting, the duties and the must-haves with you, and write the scorecard before the search starts." },
        { t: "We keep it moving", d: "We schedule the interviews and collect feedback after every round, so a good candidate isn\u2019t left waiting." },
      ],
      why: {
        t: "One partner runs your search, from the brief to the signed offer.",
        points: [
          ["Licenses come up first", "At the brief, when there is still time to plan around them."],
          ["A short list, not a pile of CVs", "Three to five candidates, each with written notes on why we recommend them."],
          ["We carry the contractor paperwork", "We hold the contract and run payroll, tax and worker classification."],
        ],
      },
      evaluate: {
        title: "a healthcare hire.",
        centre: "Your next hire",
        lede: [
          "We look at the same seven things in every industry. In healthcare, the first question is whether the person is licensed to do the job where you are.",
          "Then we look at the work itself: the setting they know, the patients or the studies, and what they were responsible for.",
        ],
        items: [
          { t: "Technical competency", d: "Licenses and credentials first, then the skills on your scorecard.", icon: "license" },
          { t: "Industry experience", d: "Which settings they know, and how close those are to yours.", icon: "briefcase" },
          { t: "Business understanding", d: "How their work affects patients, compliance and cost.", icon: "chart" },
          { t: "Career progression", d: "What they took on in each role, and why they moved.", icon: "steps" },
          { t: "Leadership capability", d: "How they\u2019ve led a unit, a site or a study, where the role calls for it.", icon: "flag" },
          { t: "Communication skills", d: "How clearly they explain their work and decisions.", icon: "speech" },
          { t: "Organizational fit", d: "How they like to work, and how your team works.", icon: "overlap" },
        ],
      },
      stepsLede: "One partner looks after your search from start to finish. Here\u2019s what we do at each step, and what we need from you.",
      steps: [
        { t: "Agree the scorecard", d: "We agree the role, the setting and the licenses it needs before we search.", you: "One sixty-minute call with your hiring manager.", icon: "checklist" },
        { t: "Build the first list", d: "Your partner approaches people who fit, and shows you the first profiles early.", you: "Look at those profiles and tell us what to correct.", icon: "pool" },
        { t: "Check and interview", d: "We interview each person against your scorecard.", mark: "Licenses checked before you meet them", you: "Nothing. You only meet the people who pass.", icon: "license" },
        { t: "Meet the shortlist", d: "We schedule the interviews and gather feedback after every round.", you: "Interview them and choose who to hire.", icon: "speech" },
        { t: "Offer to start date", d: "We handle the offer and any counter-offer, through to the day they start.", you: "Approve the offer and welcome them on day one.", icon: "flag" },
      ],
      orbit: [["nursing", "gmp"], ["trials", "clindata", "regulatory", "safety"]],
      quoteFrom: "Financial services",
      ways: [
        { t: "Contract", d: "People for a fixed term. We employ them and run their payroll.", href: routes.contractStaffing, icon: "briefcase" },
        { t: "Contract-to-hire", d: "They start on contract, then move to your payroll if it works out.", href: routes.contractStaffing, icon: "steps" },
        { t: "Full-time", d: "Permanent people, on a fee you pay only when you hire.", href: routes.directHire, icon: "flag" },
        { t: "Hiring at volume", d: "A dedicated recruiting team that works under your brand.", href: routes.rpo, icon: "pool" },
      ],
      faq: [
        { q: "Do you check licenses and credentials?", a: "Yes. We raise them with you at the brief and check them before a candidate reaches you. In the UAE that includes DHA and equivalent registrations, which run on their own timetable." },
        { q: "What do we actually get for each role?", a: "Three to five candidates, not thirty. Each one is screened against a scorecard you signed off, and comes with written notes on why we recommend them. If the first shortlist isn\u2019t right, we correct the brief and go again instead of sending more CVs." },
        { q: "Where do you hire healthcare people?", a: "Our open healthcare roles are in the United States, Canada and the UAE. The job board lists them by city, with the work style and the type of contract." },
      ],
    },
    jobDepts: ["Healthcare"],
  },
  legal: {
    title: { top: "In-house legal hires,", em: "right for your jurisdiction." },
    lede: "We find and place in-house counsel, privacy, contracts and paralegal people. Where they\u2019re admitted comes up at the brief, not after the offer.",
    seo: {
      title: "Legal Staffing & In-House Counsel Recruitment | Rivago",
      description: "Legal staffing for in-house teams: corporate, commercial and privacy counsel, contracts managers and paralegals, up to General Counsel.",
    },
    rich: rich.legal,
    jobDepts: ["Legal"],
  },
  finance: {
    title: { top: "Finance hires,", em: "screened before you meet them." },
    lede: "We find and place FP&A, accounting, compliance, treasury and audit people. Pay, notice period and right to work are checked before you meet anyone.",
    seo: {
      title: "Finance & Accounting Staffing in the US, Canada and UAE | Rivago",
      description: "Finance staffing for FP&A, accounting, compliance, AML, treasury and audit roles in the US, Canada and the UAE. Contract, contract-to-hire or permanent.",
    },
    rich: rich.finance,
    jobDepts: ["Finance"],
  },
  aerospace: {
    name: "Aerospace & defense",
    title: { top: "Aerospace hires", em: "who can work on the program." },
    lede: "We find engineers, quality people and program leaders for aerospace and defense companies and their suppliers. Clearance comes up at the brief, not after the offer.",
    seo: {
      title: "Aerospace & Defense Staffing and Recruitment | Rivago",
      description: "Aerospace and defense recruitment for systems, avionics, structures, RF, quality and program roles. Clearance needs are settled at the brief.",
    },
    rich: rich.aerospace,
    jobDepts: [],
  },
  telecom: {
    title: { top: "Telecom hires from", em: "both sides of the market." },
    lede: "We find network, 5G, RF and field operations people, for operators and for the suppliers who build for them.",
    seo: {
      title: "Telecom Staffing & Network Engineer Recruitment | Rivago",
      description: "Telecom recruitment for network architects, 5G core, RF, SDN/NFV, OSS/BSS and field operations roles, for operators and suppliers.",
    },
    rich: rich.telecom,
    jobDepts: [],
  },
  automotive: {
    title: { top: "Automotive people", em: "for the software and the line." },
    lede: "We find software, battery, safety and manufacturing people for carmakers, their suppliers and new mobility companies.",
    seo: {
      title: "Automotive Staffing & Engineering Recruitment | Rivago",
      description: "Automotive recruitment for vehicle software, ADAS, battery, powertrain, functional safety and plant roles, for carmakers and suppliers.",
    },
    rich: rich.automotive,
    jobDepts: [],
  },
  supply: {
    name: "Supply chain",
    title: { top: "People who keep", em: "your operation moving." },
    lede: "We find and place supply chain, logistics, warehouse, plant and procurement people. We compare the size of the site, not just the job title.",
    seo: {
      title: "Supply Chain & Logistics Staffing | US, Canada, UAE | Rivago",
      description: "Supply chain and operations staffing for logistics, distribution, plant, engineering, planning and procurement roles in the US, Canada and the UAE.",
    },
    rich: rich.supply,
    jobDepts: ["Operations"],
  },
  sales: {
    title: { top: "Sales and marketing hires", em: "with results you can check." },
    lede: "We find and place account executives, customer success, sales engineering and marketing people. We ask what the target was, and how much of it was theirs.",
    seo: {
      title: "Sales & Marketing Staffing in the US, Canada and UAE | Rivago",
      description: "Sales and marketing staffing for account executives, customer success, demand generation, product marketing and sales engineers in the US, Canada and the UAE.",
    },
    rich: rich.sales,
    jobDepts: ["Sales & Marketing"],
  },
  people: {
    name: "HR",
    title: { top: "HR hires for the team", em: "behind your team." },
    lede: "We find and place HR business partners, recruiters, talent leaders, and pay and training specialists. For good, or for one hiring push.",
    seo: {
      title: "HR & Recruiter Staffing in the US, Canada and UAE | Rivago",
      description: "HR staffing for HR business partners, HR managers, recruiters, sourcers, talent acquisition, compensation and L&D roles in the US, Canada and the UAE.",
    },
    rich: rich.people,
    jobDepts: ["People"],
  },
};

/* One line per practice for its card on the /industries page: the core
   roles first, then how far up the practice goes. Same roles as each sector
   page, shortened. Aerospace, telecom and automotive name only the
   leadership roles their pages list. */
export const sectorBlurb: Record<string, string> = {
  technology: "Full-stack, data, cloud, AI and QA engineers, and the leaders above them.",
  healthcare: "Nursing, clinical research, regulatory and quality roles, up to Chief Medical Officer.",
  legal: "In-house counsel, privacy, contracts and paralegal roles, up to General Counsel.",
  finance: "FP&A, accounting, compliance and treasury roles, up to Chief Financial Officer.",
  aerospace: "Manufacturing and systems engineering leadership for OEMs, defence primes and their suppliers.",
  telecom: "Network architecture, 5G core and field operations leadership, for operators and suppliers.",
  automotive: "Manufacturing, battery and software leadership for OEMs, suppliers and new mobility companies.",
  supply: "Supply chain, logistics, plant and procurement roles, up to Chief Operating Officer.",
  sales: "Account executives, customer success and demand generation, up to Chief Revenue Officer.",
  people: "HR partners, recruiters and talent acquisition, up to Chief People Officer.",
};
