import type { BoardJob } from "@/app/view-jobs/jobs-data";

/* Role families: the groups a sector page sorts its board jobs into. A job
   belongs to the first family whose `match` fits its title, so the narrower
   ones come first. Shared, because the sector page counts them and the job
   board opens on one (?fam=<id>): with one copy, "15 open roles" on a card
   and the board it opens cannot disagree. `eg` names titles on the board. */
export type RoleFamily = { id: string; t: string; eg: string; match: RegExp };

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
];

export const familyOf = (j: BoardJob): RoleFamily | undefined =>
  FAMILIES.find((g) => g.depts.includes(j.dept))?.list.find((f) => f.match.test(j.t));

export const familyById = (id: string | null): RoleFamily | undefined =>
  FAMILIES.flatMap((g) => g.list).find((f) => f.id === id);
