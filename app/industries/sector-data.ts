import type { Criterion } from "@/components/CriteriaWheel";

/* What the per-sector pages (/industries/[id]) add to the practice data in
   ./data.ts. Kept in its own file so the /industries hub, whose data and
   layout the client asked to keep as they were, is untouched by it.

   `jobDepts` maps a practice to the job board's `dept` values
   (app/view-jobs/jobs-data.ts), so a sector page can count and list its
   live roles and link to the board filtered to them.

   `core` groups the board's actual job titles in those departments into
   families. Nothing here is written from scratch: every family is a cluster
   of titles that are on the board today.

   Aerospace, telecom and automotive have no roles on the board, so they
   get no departments and no core list — their pages show the leadership
   roles the practice already claimed and nothing the board does not
   support. */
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
  /* One line under the "where hiring goes wrong" heading. */
  hardLede: string;
  hard: SectorCard[];
  /* Role families for the board's jobs in this sector. A job belongs to the
     first family whose `match` fits its title, so the narrower ones come
     first; the page sorts them by how many are open. `eg` names titles that
     are on the board. */
  families: { t: string; eg: string; match: RegExp }[];
  /* Leadership searches, named in one line under the families. */
  leadership: string[];
  /* One answer per `hard` card, in the same order. */
  answers: { t: string; d: string }[];
  /* The seven criteria from the Industries page, in the same order, worded
     for this sector. Built only from what the firm has confirmed: the coding
     task and its reviewer, and the questions it asks engineers. */
  evaluate: { title: string; centre: string; lede: string[]; items: Criterion[] };
  /* `mark` highlights a step and says why it matters. */
  steps: { t: string; d: string; mark?: string }[];
  /* What a company hiring in this sector asks first; the terms follow. */
  faq: { q: string; a: string }[];
};

export const sectorExtras: Record<string, {
  jobDepts: readonly string[];
  core: readonly string[];
  placed?: string[];
  title?: { top: string; em: string };
  lede?: string;
  rich?: SectorRich;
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
          t: "Slow loops lose people",
          d: "Good engineers rarely have one process running. Every extra round gives a faster offer time to land.",
          article: "interview-rounds",
        },
        {
          t: "The wrong engagement type",
          d: "Hire permanently for a six-month project, or on contract for a core role, and the right people say no before the search starts.",
          article: "contract-vs-permanent",
        },
      ],
      families: [
        { t: "ML & AI", eg: "AI / LLM Engineer, MLOps, Computer Vision", match: /\bML|\bAI\b|Machine Learning|Computer Vision/ },
        { t: "Security", eg: "Security Engineer, AppSec, GRC Analyst", match: /Security|GRC/ },
        { t: "QA & test automation", eg: "QA Automation Engineer, SDET", match: /\bQA\b|SDET|Test Engineering/ },
        { t: "Data & analytics", eg: "Data Engineer, Data Architect, BI Developer", match: /\bData\b|Analy|\bBI\b/ },
        { t: "DevOps, SRE & cloud", eg: "DevOps Engineer, SRE, AWS and Azure architects", match: /DevOps|SRE|Cloud|Solutions Architect|Platform|Infrastructure/ },
        { t: "Frontend & mobile", eg: "React, TypeScript, iOS and Android", match: /Frontend|iOS|Android|React Native|Mobile/ },
        { t: "Full-stack & backend", eg: "Full-Stack Engineer, Java, Go and .NET backend", match: /Full-Stack|Backend/ },
        { t: "Product & design", eg: "Product Manager, Product Designer, UX Researcher", match: /Product|Design|UX/ },
      ],
      leadership: ["VP / SVP of Engineering", "CTO", "Director of Platform / SRE", "Head of Security", "Head of AI / ML Platform"],
      /* "We settle it first" was confirmed by the firm on 21 December 2026. */
      answers: [
        { t: "We go to them", d: "Your partner builds the longlist from their own network and the teams working on the same stack, not from a job-board pull." },
        { t: "We ask, then we test", d: "We screen every candidate on what they have built and owned. Engineers also complete a coding task before you meet them." },
        { t: "We keep it moving", d: "We schedule the interviews and collect feedback after every round, so a good candidate isn\u2019t left waiting." },
        { t: "We settle it first", d: "Contract, contract-to-hire or permanent is decided with you at the brief, by the same partner who runs the search." },
      ],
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
          { t: "Organisational fit", d: "How they like to work, and how your engineers work.", icon: "overlap" },
        ],
      },
      steps: [
        { t: "Agree the scorecard", d: "You and your partner agree the stack, the level and the must-haves before the search starts." },
        { t: "Build the longlist", d: "Your partner approaches engineers who fit. You see the first profiles early, so the brief can be corrected." },
        { t: "Coding task", d: "Every engineer completes one before you meet them. You don\u2019t spend time on people who can\u2019t build.", mark: "Reviewed by a senior engineer" },
        { t: "Meet the shortlist", d: "You meet the engineers who passed. We handle the scheduling and gather feedback after every round." },
        { t: "Offer to start date", d: "We handle the offer and any counter-offer, through to the day they start." },
      ],
      faq: [
        { q: "What do we actually get for each role?", a: "Three to five candidates, not thirty. Each one is screened against a scorecard you signed off, and comes with written notes on why we recommend them. If the first shortlist isn\u2019t right, we correct the brief and go again instead of sending more CVs." },
        { q: "Can you hire a whole team, not just one engineer?", a: "Yes. For a project, we can set up and run a contract team for you, with one contract and one point of contact. For steady hiring at volume, a dedicated team can work under your brand and in your own hiring system." },
        { q: "Who owns the code they write?", a: "A permanent hire is your employee, so your own contract covers it. If we employ someone for you as Employer of Record, ownership passes to your company through the employment contract and the service agreement." },
      ],
    },
    title: { top: "Engineers who build,", em: "not CVs that match." },
    lede: "Full-stack, data, cloud, AI and QA engineers on contract, contract-to-hire or permanent terms \u2014 screened on what they\u2019ve built, by one named partner.",
    jobDepts: ["Technology", "Product", "Design"],
    core: [
      "Full-stack & backend engineers",
      "Frontend & mobile engineers",
      "Data & analytics engineers",
      "ML / AI engineers",
      "DevOps, SRE & cloud",
      "QA & test automation",
      "Security engineers",
      "Product managers & designers",
    ],
  },
  healthcare: {
    jobDepts: ["Healthcare"],
    core: [
      "Nurse managers & clinical nurse specialists",
      "Clinical research associates",
      "Clinical data managers",
      "Regulatory affairs",
      "QA / GMP",
      "Pharmacovigilance",
    ],
  },
  legal: {
    jobDepts: ["Legal"],
    core: ["Corporate & commercial counsel", "Privacy counsel", "Contracts managers", "Paralegals"],
  },
  finance: {
    jobDepts: ["Finance"],
    core: ["FP&A analysts & managers", "Controllers & accountants", "Compliance & AML", "Treasury analysts", "Internal audit"],
  },
  aerospace: { jobDepts: [], core: [] },
  telecom: { jobDepts: [], core: [] },
  automotive: { jobDepts: [], core: [] },
  supply: {
    jobDepts: ["Operations"],
    core: [
      "Supply chain & demand planning",
      "Logistics & transportation",
      "Distribution centre & plant managers",
      "Manufacturing, process & quality engineers",
      "Procurement",
    ],
  },
  sales: {
    jobDepts: ["Sales & Marketing"],
    core: ["Account executives", "Customer success", "Demand generation & product marketing", "Sales engineers & implementation"],
  },
  people: {
    jobDepts: ["People"],
    core: ["HR business partners & managers", "Technical recruiters & sourcers", "Talent acquisition managers", "Compensation & benefits", "L&D"],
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
