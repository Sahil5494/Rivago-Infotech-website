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
/* `placed` shows the placed-candidates row from lib/placements.ts. Every
   placement there is a technology hire, so only technology sets it.

   `title` / `lede` override the hub's wording on the sector page only. The
   hub's technology copy is about leadership searches; the sector page leads
   with the hands-on engineering hiring the board and the placements show,
   and keeps leadership as the second half of the sentence. */
/* `rich` turns on the longer sector page: why hiring in the sector is hard,
   why Rivago, and the search stages reworded for the sector. Written only
   from what the site already says or what the board shows — no figures that
   were not counted, no claim about technical testing, speed or guarantees.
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
  steps: { t: string; d: string }[];
};

export const sectorExtras: Record<string, {
  jobDepts: readonly string[];
  core: readonly string[];
  placed?: boolean;
  title?: { top: string; em: string };
  lede?: string;
  rich?: SectorRich;
}> = {
  technology: {
    placed: true,
    rich: {
      hardLede: "Most technology searches don\u2019t fail for lack of candidates. They fail at one of these four points.",
      hard: [
        {
          t: "The best engineers aren\u2019t looking",
          d: "Strong engineers are usually employed and not on job boards. A posting reaches the people applying to everything, not the ones you want to hire.",
          article: "anti-portal",
        },
        {
          t: "A CV lists tools, not depth",
          d: "A keyword match finds anyone who has touched a technology. Telling a year of exposure from owning it in production takes a conversation about what they actually built.",
          article: "skills-based-hiring",
        },
        {
          t: "Slow loops lose people",
          d: "Good engineers rarely have one process running. Every extra round is another week for a faster offer to land first.",
          article: "interview-rounds",
        },
        {
          t: "The wrong engagement type",
          d: "Hire permanently for a six-month project, or on contract for a core role, and the right people won\u2019t take the call. The market shrinks before the search starts.",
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
        { t: "We ask what they built", d: "Every candidate is screened against a scorecard you agreed, on what they have built and owned." },
        { t: "We keep it moving", d: "We schedule the interviews and collect feedback after every round, so a good candidate isn\u2019t left waiting." },
        { t: "We settle it first", d: "Contract, contract-to-hire or permanent is decided with you at the brief, by the same partner who runs the search." },
      ],
      steps: [
        { t: "A scorecard for the stack", d: "An intake call with the hiring manager agrees the stack, the level and the must-haves, and writes them into a scorecard before any sourcing starts." },
        { t: "Engineers who aren\u2019t on job boards", d: "A longlist from the partner\u2019s own network and the teams building on the same stack \u2014 not a job-board pull." },
        { t: "Depth, not keywords", d: "Each candidate is screened against the scorecard on what they have built and owned, not the tools listed on the CV. You see the first profiles early, so the brief can be corrected." },
        { t: "A short, managed loop", d: "We schedule the interviews and gather feedback after every round, so the process keeps moving and strong candidates are not lost to a faster offer." },
        { t: "Offer to start date", d: "Offer negotiation and counter-offer defence, through to the day they start \u2014 whether the role is contract, contract-to-hire or permanent." },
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
