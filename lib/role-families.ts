import type { BoardJob } from "@/app/view-jobs/jobs-data";

/* Role families: the groups a sector page sorts its board jobs into. A job
   belongs to the first family whose `match` fits its title, so the narrower
   ones come first. Shared, because the sector page counts them and the job
   board opens on one (?fam=<id>): with one copy, "15 open roles" on a card
   and the board it opens cannot disagree. `eg` names titles on the board. `icon` is a RoleIcon name, where it isn't
   the id. */
export type RoleFamily = { id: string; t: string; eg: string; match: RegExp; icon?: string };

const FAMILIES: { depts: readonly string[]; list: RoleFamily[] }[] = [
  {
    depts: ["Technology", "Product", "Design"],
    list: [
      { id: "ai", t: "ML & AI", eg: "AI and LLM engineers, MLOps, computer vision and ML platform.", match: /\bML|\bAI\b|Machine Learning|Computer Vision/ },
      { id: "security", t: "Security", eg: "Security engineers and architects, AppSec and GRC analysts.", match: /Security|GRC/ },
      { id: "qa", t: "QA & test automation", eg: "QA automation engineers, SDETs and test engineering leads.", match: /\bQA\b|SDET|Test Engineering/ },
      { id: "data", t: "Data & analytics", eg: "Data engineers and architects, analytics engineers and BI developers.", match: /\bData\b|Analy|\bBI\b/ },
      { id: "cloud", t: "DevOps, SRE & cloud", eg: "DevOps and platform engineers, SREs, AWS and Azure architects.", match: /DevOps|SRE|Cloud|Solutions Architect|Platform|Infrastructure/ },
      { id: "frontend", t: "Frontend & mobile", eg: "React and TypeScript engineers, iOS, Android and React Native.", match: /Frontend|iOS|Android|React Native|Mobile/ },
      { id: "backend", t: "Full-stack & backend", eg: "Full-stack engineers, and Java, Go, Python and .NET backend.", match: /Full-Stack|Backend/ },
      { id: "product", t: "Product & design", eg: "Product managers and owners, product designers and UX researchers.", match: /Product|Design|UX/ },
    ],
  },
  {
    depts: ["Healthcare"],
    list: [
      { id: "nursing", t: "Nursing", eg: "Nurse managers, clinical nurse specialists, case managers and directors of nursing.", match: /Nurs|\bRN\b/ },
      { id: "clindata", t: "Clinical data & biostatistics", eg: "Clinical data managers and biostatisticians.", match: /Data|Biostat/ },
      { id: "regulatory", t: "Regulatory affairs", eg: "Regulatory affairs managers and specialists.", match: /Regulatory/ },
      { id: "gmp", t: "Quality & GMP", eg: "QA and GMP managers.", match: /GMP|\bQA\b/ },
      { id: "safety", t: "Drug safety", eg: "Pharmacovigilance specialists.", match: /Pharmacovigilance/ },
      { id: "trials", t: "Clinical research & trials", eg: "Clinical research associates, trial coordinators and clinical project managers.", match: /Clinical/ },
    ],
  },
  {
    depts: ["Legal"],
    list: [
      { id: "privacy", t: "Privacy", eg: "Privacy counsel, for how you collect, use and share personal data.", match: /Privacy/, icon: "lock" },
      { id: "contracts", t: "Contracts", eg: "Contracts managers, from first draft to renewal.", match: /Contracts/, icon: "regulatory" },
      { id: "paralegal", t: "Paralegals", eg: "Paralegal leads, who keep matters and filings on track.", match: /Paralegal/, icon: "folder" },
      { id: "counsel", t: "Corporate & commercial counsel", eg: "Corporate counsel and senior commercial counsel.", match: /Counsel/, icon: "scales" },
    ],
  },
  {
    depts: ["Finance"],
    list: [
      { id: "aml", t: "Anti-money laundering", eg: "AML analysts, who review alerts and investigate transactions.", match: /AML/, icon: "search" },
      { id: "compliance", t: "Compliance", eg: "Compliance officers and managers, and regulatory compliance leads.", match: /Compliance/, icon: "security" },
      { id: "treasury", t: "Treasury", eg: "Treasury analysts, for cash, funding and bank relationships.", match: /Treasury/, icon: "coins" },
      { id: "audit", t: "Internal audit", eg: "Internal auditors, who test controls and report what they find.", match: /Audit/, icon: "qa" },
      { id: "accounting", t: "Accounting & control", eg: "Financial controllers, assistant controllers and revenue accountants.", match: /Controller|Accountant/, icon: "calculator" },
      { id: "fpa", t: "FP&A & finance managers", eg: "FP&A analysts and managers, and commercial finance managers.", match: /FP&A|Finance/, icon: "clindata" },
    ],
  },
  {
    depts: ["Operations"],
    list: [
      { id: "opseng", t: "Engineering & quality", eg: "Manufacturing, process and quality engineers.", match: /Engineer/, icon: "gear" },
      { id: "dc", t: "Distribution centers", eg: "Distribution center managers, for the site, its shifts and its people.", match: /Distribution/, icon: "warehouse" },
      { id: "logistics", t: "Logistics & transport", eg: "Logistics coordinators and managers, and transportation managers.", match: /Logistics|Transportation/, icon: "truck" },
      { id: "procurement", t: "Procurement", eg: "Procurement managers, for suppliers, contracts and cost.", match: /Procurement/, icon: "box" },
      { id: "plant", t: "Plant & production", eg: "Plant managers, production supervisors and maintenance managers.", match: /Plant|Production|Maintenance/, icon: "factory" },
      { id: "planning", t: "Supply chain & planning", eg: "Supply chain managers and directors, and demand planners.", match: /Supply Chain|Planner/, icon: "plan" },
    ],
  },
  {
    depts: ["Sales & Marketing"],
    list: [
      { id: "ae", t: "Account executives", eg: "Account executives, senior and enterprise account executives.", match: /Account Executive/, icon: "bubble" },
      { id: "success", t: "Customer success", eg: "Customer success managers and technical account managers.", match: /Customer Success|Technical Account/, icon: "smile" },
      { id: "saleseng", t: "Sales engineering", eg: "Sales engineers and implementation consultants.", match: /Sales Engineer|Implementation/, icon: "gear" },
      { id: "saleslead", t: "Sales leadership", eg: "Sales managers and VPs of sales, who own the team\u2019s number.", match: /Sales Manager|VP of Sales/, icon: "target" },
      { id: "demand", t: "Demand generation & SEO", eg: "Demand generation managers and SEO managers.", match: /Demand|SEO/, icon: "megaphone" },
      { id: "brand", t: "Product & brand marketing", eg: "Product marketing managers and brand managers.", match: /Product Marketing|Brand/, icon: "product" },
    ],
  },
  {
    depts: ["People"],
    list: [
      { id: "rewards", t: "Compensation & benefits", eg: "Analysts for pay bands, benefits and reviews.", match: /Compensation/, icon: "coins" },
      { id: "learning", t: "Learning & development", eg: "L&D managers, who plan and run training.", match: /L&D/, icon: "book" },
      { id: "ta", t: "Talent acquisition leaders", eg: "Talent acquisition managers and heads of talent acquisition.", match: /Talent Acquisition/, icon: "target" },
      { id: "recruiters", t: "Recruiters & sourcers", eg: "Technical recruiters, senior recruiters and talent sourcers.", match: /Recruiter|Sourcer/, icon: "recruit" },
      { id: "hrm", t: "HR managers", eg: "HR managers, who run policy, employee relations and day-to-day HR.", match: /HR Manager/, icon: "org" },
      { id: "hrbp", t: "HR business partners", eg: "HR business partners and senior partners, who work with your leaders.", match: /Business Partner/, icon: "people" },
    ],
  },
];

export const familyOf = (j: BoardJob): RoleFamily | undefined =>
  FAMILIES.find((g) => g.depts.includes(j.dept))?.list.find((f) => f.match.test(j.t));

export const familyById = (id: string | null): RoleFamily | undefined =>
  FAMILIES.flatMap((g) => g.list).find((f) => f.id === id);
