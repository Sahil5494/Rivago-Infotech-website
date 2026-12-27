import type { SectorRich } from "./sector-data";
import { routes } from "@/lib/routes";

/* The longer sector page's words for the eight practices after technology and
   healthcare (sector-data.ts). Nothing here is a new fact about the firm.
   What makes each market hard, and what is checked first, restates the
   sector panels on /services; the role lists are the job board's, or for
   aerospace, telecom and automotive, which have no jobs there, the same
   /services panels. Change those with these.
   The firm confirmed on 27 December 2026 that it does what these pages say it
   checks: admission and conflicts (legal); pay, notice, right to work and
   counter-offers (finance); clearance and ITAR/EAR (aerospace); the sales
   target and the person's share of it; relocation (supply, automotive).

   None of these practices has placements to show, and only finance and HR
   have a client quote of their own, so the rest name the quote to borrow; it
   always appears under its real industry. */

/* What reads the same in every sector. */
const ways: SectorRich["ways"] = [
  { t: "Contract", d: "People for a fixed term. We employ them and run their payroll.", href: routes.contractStaffing, icon: "briefcase" },
  { t: "Contract-to-hire", d: "They start on contract, then move to your payroll if it works out.", href: routes.contractStaffing, icon: "steps" },
  { t: "Full-time", d: "Permanent people, on a fee you pay only when you hire.", href: routes.directHire, icon: "flag" },
  { t: "Hiring at volume", d: "A dedicated recruiting team that works under your brand.", href: routes.rpo, icon: "pool" },
];
const whyTitle = "One partner runs your search, from the brief to the signed offer.";
const shortList: [string, string] = ["A short list, not a pile of CVs", "Three to five candidates, each with written notes on why we recommend them."];
const paperwork: [string, string] = ["We carry the contractor paperwork", "We hold the contract and run payroll, tax and worker classification."];
const early: [string, string] = ["You see the first profiles early", "So we can correct the brief before the shortlist is set."];
const stepsLede = "One partner looks after your search from start to finish. Here\u2019s what we do at each step, and what we need from you.";
const whatYouGet = { q: "What do we actually get for each role?", a: "Three to five candidates, not thirty. Each one is screened against a scorecard you signed off, and comes with written notes on why we recommend them. If the first shortlist isn\u2019t right, we correct the brief and go again instead of sending more CVs." };
const confidential = "Yes. We sign an NDA on request, approach people directly, and keep your name out of the search until you choose to share it.";

/* The five steps; the brief, the first list and the screening change by sector. */
const steps = (brief: string, list: string, screen: { t: string; d: string; mark: string; icon: SectorRich["steps"][number]["icon"] }): SectorRich["steps"] => [
  { t: "Agree the scorecard", d: brief, you: "One sixty-minute call with your hiring manager.", icon: "checklist" },
  { t: "Build the first list", d: list, you: "Look at those profiles and tell us what to correct.", icon: "pool" },
  { ...screen, you: "Nothing. You only meet the people who pass." },
  { t: "Meet the shortlist", d: "We schedule the interviews and gather feedback after every round.", you: "Interview them and choose who to hire.", icon: "speech" },
  { t: "Offer to start date", d: "We handle the offer and any counter-offer, through to the day they start.", you: "Approve the offer and welcome them on day one.", icon: "flag" },
];

/* The seven criteria, always in the Industries page's order. */
const seven = (d: [string, string, string, string, string, string, string]): SectorRich["evaluate"]["items"] => [
  { t: "Technical competency", d: d[0], icon: "checklist" },
  { t: "Industry experience", d: d[1], icon: "briefcase" },
  { t: "Business understanding", d: d[2], icon: "chart" },
  { t: "Career progression", d: d[3], icon: "steps" },
  { t: "Leadership capability", d: d[4], icon: "flag" },
  { t: "Communication skills", d: d[5], icon: "speech" },
  { t: "Organizational fit", d: d[6], icon: "overlap" },
];

export const legal: SectorRich = {
  hardLede: "In-house legal hires fail on jurisdiction more often than on ability. These are the four places to watch.",
  hard: [
    { t: "Admitted in the wrong place", d: "A strong lawyer can win every interview and still not be able to advise where your role sits." },
    { t: "Word gets out", d: "When you\u2019re replacing someone, the person in the seat may not know the search is running." },
    { t: "Conflicts appear late", d: "A conflict found after the offer ends the hire, and you start again." },
    { t: "\u201cCounsel\u201d covers everything", d: "Commercial contracts, privacy and corporate work are three different jobs under one title.", article: "job-brief" },
  ],
  leadership: ["General Counsel", "Deputy General Counsel", "Head of Commercial / Privacy", "Head of Securities & M&A"],
  answers: [
    { t: "We ask where they\u2019re admitted", d: "Admission is one of our first questions, not one of the last, and we ask it for the place your role sits." },
    { t: "We keep it quiet", d: "We sign an NDA on request, approach people directly, and keep your name out of it until you choose to share it." },
    { t: "We raise conflicts early", d: "We go through likely conflicts with you before anyone is approached, not after an offer." },
    { t: "We define the work first", d: "We agree what the person will handle in their first months, and write the scorecard around that." },
  ],
  why: { t: whyTitle, points: [["Confidential when you need it", "An NDA on request, direct approaches, and no job posting unless you want one."], shortList, paperwork] },
  evaluate: {
    title: "a legal hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. For lawyers, the first question is whether they can advise in the place your role sits.",
      "Then we look at the work: what crossed their desk, what they decided themselves, and what they sent to outside counsel.",
    ],
    items: seven([
      "Admission first, then the areas of law on your scorecard.",
      "In-house or law firm, and how close their matters are to yours.",
      "How they weigh legal risk against what the business wants to do.",
      "What they handled in each role, and why they moved.",
      "How they\u2019ve led a legal team or outside counsel, where the role calls for it.",
      "How clearly they explain a legal point to someone who isn\u2019t a lawyer.",
      "How they like to work, and how your team works with legal.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the work, the level and where they must be admitted.",
    "Your partner approaches lawyers and legal staff who fit, and shows you the first profiles early.",
    { t: "Check and interview", d: "We interview each person against your scorecard.", mark: "Admission checked before you meet them", icon: "license" },
  ),
  ways,
  orbit: [["scales", "lock"], ["regulatory", "folder", "court"]],
  quoteFrom: "Banking",
  faq: [
    { q: "Do you check where a lawyer is admitted?", a: "Yes. We agree with you where the person must be admitted at the brief, and check it before you meet them." },
    { q: "Can you replace someone without them finding out?", a: confidential },
    whatYouGet,
  ],
};

export const finance: SectorRich = {
  hardLede: "Many finance searches are lost after the offer, not before it. These are the four usual reasons.",
  hard: [
    { t: "The counter-offer wins", d: "Your candidate says yes, resigns, and their employer pays them to stay.", article: "offer-declined" },
    { t: "One title, two jobs", d: "One controller closes the books for a single company. Another consolidates ten.", article: "job-brief" },
    { t: "Too many people sign off", d: "When the CFO, the board and HR each want something different, the search keeps restarting.", article: "panel-debrief" },
    { t: "The salary was a guess", d: "A range set after you\u2019ve met someone is really that person\u2019s range.", article: "salary-band" },
  ],
  leadership: ["Chief Financial Officer", "Head of Treasury", "VP of FP&A", "Quant Research Lead", "Head of Risk & Compliance"],
  answers: [
    { t: "We plan for it", d: "We ask what their employer will do the day they resign, before your offer goes out." },
    { t: "We ask about the work", d: "We agree the size, the systems and the reporting they must know, and screen for that instead of the title." },
    { t: "We get everyone to agree", d: "The brief is agreed with everyone who signs off, before the search starts." },
    { t: "We settle pay first", d: "We agree the range with you at the brief, and check what each candidate expects before you meet them." },
  ],
  why: { t: whyTitle, points: [["The basics are checked first", "Pay expectations, notice period and right to work, before you meet anyone."], shortList, paperwork] },
  evaluate: {
    title: "a finance hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In finance, we want to know what they closed, forecast or signed off themselves, and what they only helped with.",
      "Where the role needs a regulator\u2019s approval or a professional qualification, we raise that at the start.",
    ],
    items: seven([
      "The accounting, modeling or compliance skills on your scorecard.",
      "The size and type of company they know, and how close it is to yours.",
      "Which number they changed, and what the business did about it.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led a team or a month-end close, where the role calls for it.",
      "How clearly they explain the numbers to people outside finance.",
      "How they like to work, and how your team works.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the role, the range and any approvals it needs, with everyone who signs off.",
    "Your partner approaches people who fit, and shows you the first profiles early.",
    { t: "Screen and interview", d: "We interview each person against your scorecard.", mark: "Pay and notice period checked first", icon: "checklist" },
  ),
  ways,
  orbit: [["clindata", "coins"], ["calculator", "security", "search", "qa"]],
  quoteFrom: "Financial services",
  faq: [
    whatYouGet,
    { q: "How do you deal with counter-offers?", a: "Early. We talk with each candidate about what their employer is likely to do when they resign, before your offer goes out. We then stay with them through the offer and any counter-offer, up to the day they start." },
    { q: "Where do you hire finance people?", a: "Our open finance roles are in the United States, Canada and the UAE. The job board lists them by city, with the work style and the type of contract." },
  ],
};

export const supply: SectorRich = {
  hardLede: "The job title rarely tells you the size of the job. That\u2019s where most operations searches go wrong.",
  hard: [
    { t: "Same title, different job", d: "One plant manager runs a sixty-person site. Another runs six hundred people across three shifts.", article: "job-brief" },
    { t: "The good ones are on shift", d: "People running a site well aren\u2019t at a desk reading job ads.", article: "anti-portal" },
    { t: "Relocation comes up last", d: "The job is where the site is. Some people only say they can\u2019t move once the offer arrives." },
    { t: "Seasonal need, permanent hire", d: "Hire permanently for a peak and you have too many people when it ends.", article: "contract-vs-permanent" },
  ],
  leadership: ["Chief Operating Officer", "VP of Supply Chain", "Head of Distribution", "Director of S&OP"],
  answers: [
    { t: "We ask about the site", d: "Headcount, shifts, volumes and systems go on the scorecard, so we compare operations and not titles." },
    { t: "We go to them", d: "Your partner builds the list from their own network and approaches people directly, not from a job-board pull." },
    { t: "We raise it first", d: "We ask about location and moving before the shortlist is built, not at the offer." },
    { t: "We settle the type first", d: "Contract, contract-to-hire or permanent is decided with you at the brief, by the partner who runs the search." },
  ],
  why: { t: whyTitle, points: [["We compare operations, not titles", "Site size, shifts and volumes are agreed with you before we search."], shortList, paperwork] },
  evaluate: {
    title: "an operations hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In operations, we start with what they ran: how many people, how many shifts, and how much went through the site.",
      "Then we ask about a bad week. What stopped, what they did first, and what they changed so it wouldn\u2019t happen again.",
    ],
    items: seven([
      "The planning, process or systems skills on your scorecard.",
      "What kind of site or network they\u2019ve run, and how close it is to yours.",
      "How a late truck or a stopped line shows up in cost and service.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led shifts, sites or suppliers, where the role calls for it.",
      "How clearly they explain a problem, on the floor and in the office.",
      "How they like to work, and how your site works.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the site, the shifts and the must-haves with whoever runs the operation.",
    "Your partner approaches people who fit, and shows you the first profiles early.",
    { t: "Screen and interview", d: "We interview each person against your scorecard.", mark: "Location and shifts settled first", icon: "checklist" },
  ),
  ways,
  orbit: [["truck", "factory"], ["warehouse", "gear", "plan", "box"]],
  quoteFrom: "Professional services",
  faq: [
    { q: "Can you help with seasonal or high-volume hiring?", a: "Yes. People can join on contract for a fixed period, and we employ them and run their payroll. For steady hiring at volume, a dedicated team can work under your brand and in your own hiring system." },
    whatYouGet,
    { q: "Where do you hire operations people?", a: "Our open supply chain and operations roles are in the United States, Canada and the UAE. The job board lists them by city, with the work style and the type of contract." },
  ],
};

export const sales: SectorRich = {
  hardLede: "Almost every sales CV says \u201c100% to plan.\u201d The hard part is finding out what that means.",
  hard: [
    { t: "Every CV hit the number", d: "\u201c100% to plan\u201d doesn\u2019t say what the plan was, or how many people carried it." },
    { t: "New business or renewals?", d: "Winning new customers and keeping existing ones are different skills, often written up the same way." },
    { t: "The pay was compared wrong", d: "Base plus commission can\u2019t be compared with salary alone. It often shows only when the offer is turned down.", article: "comparing-offers" },
    { t: "The best sellers aren\u2019t applying", d: "They\u2019re making good money where they are, and a job ad won\u2019t reach them.", article: "anti-portal" },
  ],
  leadership: ["Chief Revenue Officer", "VP of Marketing", "Head of Demand Gen", "VP of Customer Success"],
  answers: [
    { t: "We ask about the plan", d: "What the target was, how many people shared it, and how much of it was theirs." },
    { t: "We ask where it came from", d: "We separate new business from renewals, and match it to what you need sold." },
    { t: "We compare the whole package", d: "We look at on-target earnings, not only base, and agree it with you at the brief." },
    { t: "We go to them", d: "Your partner builds the list from their own network and approaches people directly, not from a job-board pull." },
  ],
  why: { t: whyTitle, points: [["We ask about the number", "What the plan was, who carried it, and where the revenue came from."], shortList, early] },
  evaluate: {
    title: "a sales or marketing hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In sales, we start with the number: what the plan was, and whether they beat it on their own.",
      "In marketing, we ask what they ran, what it cost, and what the business got from it.",
    ],
    items: seven([
      "The selling, campaign or product skills on your scorecard.",
      "What they sold or marketed, to whom, and how close that is to yours.",
      "How their work turned into revenue, not only activity.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led a team or a region, where the role calls for it.",
      "How they explain a deal they lost, as well as one they won.",
      "How they like to work, and how your team works.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the target, the territory and the pay plan before we search.",
    "Your partner approaches people who fit, and shows you the first profiles early.",
    { t: "Screen and interview", d: "We interview each person against your scorecard.", mark: "We ask what the plan really was", icon: "chart" },
  ),
  ways,
  orbit: [["bubble", "megaphone"], ["smile", "target", "gear", "product"]],
  quoteFrom: "Technology",
  faq: [
    { q: "How do you check a sales record?", a: "We ask about it in the interview instead of relying on the CV: what the plan was, how many people carried it, and whether the revenue was new business or renewals. What we learn goes into the written notes you get with each candidate." },
    whatYouGet,
    { q: "Where do you hire sales and marketing people?", a: "Our open sales and marketing roles are in the United States, Canada and the UAE. The job board lists them by city, with the work style and the type of contract." },
  ],
};

export const people: SectorRich = {
  hardLede: "HR hires shape every hire that comes after them. These four problems come up most.",
  hard: [
    { t: "HR means many jobs", d: "One HR manager runs payroll and policy. Another coaches leaders all day.", article: "job-brief" },
    { t: "Good interviewers interview well", d: "People who run interviews for a living know every question you\u2019re about to ask.", article: "structured-interviews" },
    { t: "Permanent, for a hiring push", d: "You may need three recruiters for six months, not for good.", article: "contract-vs-permanent" },
    { t: "Your own team is watching", d: "Replacing someone in HR is hard to keep quiet when HR runs the hiring." },
  ],
  leadership: ["Chief People Officer", "VP of Talent Acquisition", "Head of Total Rewards", "Director of L&D"],
  answers: [
    { t: "We define the job first", d: "We agree what the person will own in their first months, and write the scorecard around that." },
    { t: "We score every answer", d: "Everyone is asked the same agreed questions and marked against your scorecard, so polish alone doesn\u2019t win." },
    { t: "We settle the type first", d: "Contract, contract-to-hire or permanent is decided with you at the brief, by the partner who runs the search." },
    { t: "We work outside your system", d: "We sign an NDA on request, approach people directly, and keep your name out of it until you\u2019re ready." },
  ],
  why: { t: whyTitle, points: [["We do this work ourselves", "Recruiting is our own job, so we know what a good recruiter does."], shortList, paperwork] },
  evaluate: {
    title: "an HR hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In HR and recruiting, we want examples: a hire they fought for, a hard conversation, a policy they changed.",
      "We also ask what they measured, and what happened to that number while they were there.",
    ],
    items: seven([
      "The recruiting, HR or pay skills on your scorecard.",
      "The size and stage of company they know, and how close it is to yours.",
      "How their work helped the business hire, keep or develop people.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led a team or advised leaders, where the role calls for it.",
      "How they handle a conversation nobody wants to have.",
      "How they like to work, and how your managers work with HR.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree what the role owns, who it answers to and the must-haves.",
    "Your partner approaches people who fit, and shows you the first profiles early.",
    { t: "Screen and interview", d: "Everyone gets the same agreed questions.", mark: "Scored against your scorecard", icon: "checklist" },
  ),
  ways,
  orbit: [["people", "recruit"], ["org", "target", "coins", "book"]],
  quoteFrom: "Banking",
  faq: [
    { q: "Can you send recruiters on contract?", a: "Yes. Recruiters and sourcers can join you for a fixed term, and we employ them and run their payroll. If you\u2019d rather hand over the hiring itself, a dedicated team of ours can work under your brand." },
    { q: "Can you replace someone in HR confidentially?", a: confidential },
    whatYouGet,
  ],
};

export const aerospace: SectorRich = {
  roles: [
    { t: "Manufacturing", d: "Directors of manufacturing, for aircraft makers and their suppliers.", icon: "factory" },
    { t: "Systems engineering", d: "Principal systems engineers, who make the parts work as one.", icon: "ai" },
    { t: "Avionics", d: "Engineers for flight, navigation and cockpit electronics.", icon: "plane" },
    { t: "Structures & propulsion", d: "Stress, structures and propulsion engineers.", icon: "truss" },
    { t: "RF & radar", d: "Engineers for radar, antennas and radio systems.", icon: "antenna" },
    { t: "Quality", d: "Quality managers who know AS9100.", icon: "gmp" },
    { t: "Program management", d: "Program managers, including cleared roles.", icon: "plan" },
    { t: "Security & compliance", d: "Cleared cybersecurity directors, and heads of FAR compliance.", icon: "security" },
  ],
  hardLede: "In aerospace and defense, the right person on paper may not be allowed to do the job.",
  hard: [
    { t: "Clearance sets the date", d: "Someone already cleared can start far sooner than someone who still needs sponsoring." },
    { t: "Export rules rule people out", d: "ITAR or EAR can end a hire after everyone has agreed on the person." },
    { t: "The title hides the program", d: "Two systems engineers can have the same title and have worked on nothing alike.", article: "job-brief" },
    { t: "Few people, all employed", d: "The people you want are already working on someone else\u2019s program.", article: "anti-portal" },
  ],
  leadership: ["Director of Manufacturing", "Head of FAR compliance", "Director of Cleared Cybersecurity"],
  answers: [
    { t: "We ask at the brief", d: "We agree what clearance the role needs before we search, because it decides who we can approach." },
    { t: "We raise it upfront", d: "If the role falls under ITAR or EAR, we ask about eligibility at the start, not at the offer." },
    { t: "We screen on the program", d: "We ask what they worked on and which part was theirs, as far as they\u2019re allowed to say." },
    { t: "We go to them", d: "Your partner builds the list from their own network and approaches people directly, not from a job-board pull." },
  ],
  why: { t: whyTitle, points: [["Clearance comes up first", "At the brief, when there is still time to plan around it."], shortList, early] },
  evaluate: {
    title: "an aerospace hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In aerospace and defense, two questions come first: what clearance the role needs, and whether export rules apply.",
      "Then we look at the program they worked on, which part was theirs, and what stage it reached.",
    ],
    items: seven([
      "The engineering or quality skills on your scorecard.",
      "Which kinds of program they know, and how close those are to yours.",
      "How their work affects safety, schedule and cost.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led engineers or a program, where the role calls for it.",
      "How clearly they explain a technical decision and the risk in it.",
      "How they like to work, and how your team works.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the role, the program and the clearance it needs before we search.",
    "Your partner approaches people who fit, and shows you the first profiles early.",
    { t: "Check and interview", d: "We interview each person against your scorecard.", mark: "Clearance and export rules come first", icon: "license" },
  ),
  ways,
  orbit: [["plane", "ai"], ["factory", "antenna", "gmp", "security"]],
  quoteFrom: "Technology",
  faq: [
    { q: "How do you handle security clearances?", a: "We establish what the role needs at the brief, because it decides who can realistically be approached and when they could start. If it also falls under ITAR or EAR, we raise eligibility at the same point." },
    whatYouGet,
    { q: "We need a role that isn\u2019t listed here. Can you help?", a: "Send us a brief. We\u2019ll tell you plainly whether it\u2019s a search we can run well." },
  ],
};

export const telecom: SectorRich = {
  roles: [
    { t: "Network architecture", d: "Principal network architects and core network engineers.", icon: "ai" },
    { t: "5G core", d: "Heads of 5G core engineering, and the engineers under them.", icon: "chip" },
    { t: "Radio & RF", d: "RF engineers, for coverage, capacity and radio sites.", icon: "antenna" },
    { t: "SDN & NFV", d: "Engineers for software-defined and virtual networks.", icon: "backend" },
    { t: "Transport & backhaul", d: "Engineers for the links between sites and the core.", icon: "route" },
    { t: "OSS & BSS", d: "Specialists in the systems that run networks and billing.", icon: "data" },
    { t: "Network & field operations", d: "Network operations VPs and field operations directors.", icon: "gear" },
    { t: "Telecom product", d: "Product managers for telecom services and platforms.", icon: "product" },
  ],
  hardLede: "Operators and their suppliers hire from the same small group of people. That causes most of the trouble.",
  hard: [
    { t: "Searching half the market", d: "A recruiter who only knows operators never reaches the people at the suppliers, and the reverse." },
    { t: "The rate is wrong", d: "Operators and suppliers pay differently. Use one side\u2019s numbers and the other side says no.", article: "salary-benchmarking" },
    { t: "The leaders aren\u2019t looking", d: "The people who run networks well are busy running them. A job ad won\u2019t reach them.", article: "anti-portal" },
    { t: "A rollout isn\u2019t forever", d: "Hire permanently for a rollout and you have a full team when the work is done.", article: "contract-vs-permanent" },
  ],
  leadership: ["VP of Network Operations", "Head of 5G Core Engineering", "Director of Field Operations"],
  answers: [
    { t: "We work both sides", d: "We recruit for operators and for the suppliers who build for them, so we look across the whole market." },
    { t: "We agree the rate first", d: "We compare both sides of the market and settle the range with you at the brief." },
    { t: "We go to them", d: "Your partner builds the list from their own network and approaches people directly, not from a job-board pull." },
    { t: "We settle the type first", d: "Contract, contract-to-hire or permanent is decided with you at the brief, by the partner who runs the search." },
  ],
  why: { t: whyTitle, points: [["Operators and suppliers", "We recruit on both sides, so we search the whole market."], shortList, paperwork] },
  evaluate: {
    title: "a telecom hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In telecom, we ask which network they worked on, at what scale, and which part they were responsible for.",
      "Then we ask about a night it went down: what they saw, what they tried first, and how service came back.",
    ],
    items: seven([
      "The network, radio or systems skills on your scorecard.",
      "Operator or supplier side, and how close their network is to yours.",
      "How an outage or a late rollout affects customers and cost.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led engineers or field crews, where the role calls for it.",
      "How clearly they explain a fault and what they did about it.",
      "How they like to work, and how your team works.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the network, the level and the rate before we search.",
    "Your partner approaches people at operators and suppliers, and shows you the first profiles early.",
    { t: "Screen and interview", d: "We ask what they built or ran, and at what scale.", mark: "Marked against your scorecard", icon: "checklist" },
  ),
  ways,
  orbit: [["antenna", "chip"], ["ai", "route", "data", "backend"]],
  quoteFrom: "Technology",
  faq: [
    { q: "Do you hire for operators, suppliers or both?", a: "Both. We recruit for operators and for the suppliers who build for them. We agree an off-limits list with you before any sourcing starts, so you know who we won\u2019t approach." },
    { q: "Can you staff a rollout or a project?", a: "Yes. We can set up and run a contract team for you, with one contract and one point of contact. We employ the people and run their payroll." },
    whatYouGet,
  ],
};

export const automotive: SectorRich = {
  roles: [
    { t: "Vehicle software", d: "Software VPs and embedded systems engineers.", icon: "chip" },
    { t: "ADAS & autonomy", d: "Driver-assistance and autonomy engineers.", icon: "eye" },
    { t: "Battery", d: "Heads of battery engineering, for cells, packs and systems.", icon: "battery" },
    { t: "Powertrain", d: "Engineers for engines, motors and drivelines.", icon: "gear" },
    { t: "Functional safety", d: "Functional safety leads who know ISO 26262.", icon: "security" },
    { t: "Manufacturing & plant", d: "Plant and production managers, and manufacturing process engineers.", icon: "factory" },
    { t: "Supply quality", d: "Heads of supply quality, for the parts others make for you.", icon: "gmp" },
    { t: "Vehicle integration", d: "Engineers who bring hardware and software together in the car.", icon: "car" },
  ],
  hardLede: "Cars are now built by software teams and production teams together. Few people have worked in both.",
  hard: [
    { t: "Software or the line, rarely both", d: "Good software people may never have seen a production line, and the reverse." },
    { t: "Relocation decides it", d: "Moving ends more of these searches than pay does, and it often comes up last." },
    { t: "Everyone wants the same people", d: "Carmakers, their suppliers and new mobility companies are all after the same engineers.", article: "anti-portal" },
    { t: "Slow interviews lose people", d: "Each extra round gives another company time to make its offer.", article: "interview-rounds" },
  ],
  leadership: ["Director of Manufacturing Engineering", "Head of Battery Engineering", "VP of Software (SDV)", "Head of Supply Quality"],
  answers: [
    { t: "We agree which matters more", d: "We settle with you what they must already know and what they can learn, before we search." },
    { t: "We raise it on the first call", d: "We ask about moving at the start, so it doesn\u2019t surprise anyone at the offer." },
    { t: "We search all three", d: "Your partner approaches people at carmakers, suppliers and mobility companies directly." },
    { t: "We keep it moving", d: "We schedule the interviews and collect feedback after every round, so a good candidate isn\u2019t left waiting." },
  ],
  why: { t: whyTitle, points: [["Relocation comes up first", "On the first call, not when the offer goes out."], shortList, early] },
  evaluate: {
    title: "an automotive hire.",
    centre: "Your next hire",
    lede: [
      "We look at the same seven things in every industry. In automotive, we ask what they worked on, which part was theirs, and whether it reached production.",
      "We also ask how they worked with the other side: software people with the plant, and plant people with software.",
    ],
    items: seven([
      "The software, engineering or plant skills on your scorecard.",
      "Carmaker, supplier or new mobility, and how close that is to you.",
      "How their work affects safety, launch dates and cost.",
      "What they took on in each role, and why they moved.",
      "How they\u2019ve led engineers, a line or a launch, where the role calls for it.",
      "How clearly they explain their work to people outside their field.",
      "How they like to work, and how your team works.",
    ]),
  },
  stepsLede,
  steps: steps(
    "We agree the role, the site and the must-haves before we search.",
    "Your partner approaches people at carmakers and suppliers, and shows you the first profiles early.",
    { t: "Screen and interview", d: "We interview each person against your scorecard.", mark: "Relocation settled first", icon: "checklist" },
  ),
  ways,
  orbit: [["car", "battery"], ["chip", "factory", "eye", "gear"]],
  quoteFrom: "Banking",
  faq: [
    { q: "Do you hire for carmakers, suppliers or both?", a: "Both, and for new mobility companies. We agree an off-limits list with you before any sourcing starts, so you know who we won\u2019t approach." },
    whatYouGet,
    { q: "We need a role that isn\u2019t listed here. Can you help?", a: "Send us a brief. We\u2019ll tell you plainly whether it\u2019s a search we can run well." },
  ],
};
