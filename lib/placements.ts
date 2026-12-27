/* Candidates Rivago has placed, as supplied by the firm (October 2026):
   name and the role they were placed into. Shown on /search-jobs under
   "Don't just take it from us".

   Names only, no quotes. Nobody on this list has been quoted, and words
   must not be attributed to them until they have given them. When someone
   does, add a `quote` here rather than writing one.

   Check before going live that each person is happy to be named publicly.
   Spellings are as supplied, with capitalisation normalised. "Hari Parasd"
   was corrected to "Hariprasad" by the firm (2 October 2026). */
/* `field` groups the role for the card's tag. It is the firm's practice
   area for the role, not anything the person said. */
/* `country` is where the job was, as the firm stated it on 27 December 2026;
   absent where it did not say. `fullTime` marks the people it named as
   full-time employees the same day; everyone else was on contract. The companies they joined are deliberately not
   recorded here: naming a client needs that client's permission. */
/* `quote` is the person's own words, added only once they have sent them.
   When present, their card switches to the quote layout automatically. */
export type Placement = { name: string; role?: string; field?: string; country?: "US" | "Canada"; fullTime?: true; quote?: string };

export const placements: Placement[] = [
  { name: "Varun Singh", role: "Python Developer", field: "Software engineering", country: "Canada" },
  { name: "Aditya Anandesi", role: "Salesforce Developer", field: "CRM & Salesforce", country: "Canada" },
  { name: "Ravikiran Yadava", role: "Front-end ReactJS Developer", field: "Front-end", country: "Canada" },
  { name: "Arshdeep Singh", role: "Java Backend Developer", field: "Software engineering", country: "Canada" },
  { name: "Naga Satish Reddy Dwarampudi", role: "Java Backend Developer", field: "Software engineering" },
  { name: "Alexey Kuvshinov", role: "Lead Python Developer", field: "Software engineering", country: "Canada", fullTime: true },
  { name: "Hariprasad Thalisetti", role: "Senior Data Engineer", field: "Data", country: "Canada" },
  { name: "Raymond Chang", role: "Data Analyst", field: "Data", country: "US" },
  { name: "Sai Akhil", role: "Graph Data Engineer", field: "Data", country: "US" },
  { name: "Radha Krishnan Swamynathan", role: "Java Developer with ReactJS", field: "Software engineering", country: "Canada" },
  { name: "Jagadeeshwara Rao", country: "US" }, // role not supplied
  { name: "Sameer Siddique", role: "Front End Engineer", field: "Front-end", country: "Canada" },
  { name: "Zain Syed", role: "UI React Developer", field: "Front-end", country: "Canada" },
  { name: "Deepak Alumuru", role: "MDM Data Engineer", field: "Data", country: "Canada" },
  { name: "Christian Gaviria Alvarez", role: "Sr. PHP Developer", field: "Software engineering", country: "US" },
  { name: "Venu Saraf", role: "Sr. AEM Developer", field: "Digital experience", country: "Canada" },
  { name: "Kisanthyi Jeyakumar", role: "Support Engineer", field: "Support" },
  { name: "Vamsi Krishna Tetali", role: "AI Engineer", field: "AI & ML" },
  /* Added 2 October 2026, roles supplied by the firm. */
  { name: "Ram Tiwari", role: "Integration Program Manager", field: "Program management" },
  { name: "Sri Chakra Manas", role: "Java Engineer", field: "Software engineering" },
  { name: "Aravindhan Kumar", role: "PHP Engineer", field: "Software engineering" },
  /* Added 27 December 2026, supplied by the firm. */
  { name: "Raja Jagadeesan", role: "Java Tech Lead", field: "Software engineering", country: "US", fullTime: true },
  { name: "Muthukumararaja Boorasamy", role: "Salesforce Architect", field: "CRM & Salesforce", country: "US", fullTime: true },
  { name: "Samir Shams", role: "Project Manager / Scrum Master", field: "Program management", country: "US", fullTime: true },
  { name: "Rakshanda Reddy Jakkula", fullTime: true }, // role not supplied
];

/* Who "Don't just take it from us" on Search Jobs shows, in order — chosen
   by the firm. Names must match entries above exactly. */
export const featuredPlacements = ["Ram Tiwari", "Sri Chakra Manas", "Ravikiran Yadava", "Aravindhan Kumar", "Varun Singh", "Hariprasad Thalisetti"];

/* First and last initial: "Naga Satish Reddy Dwarampudi" -> "ND". */
export const initials = (name: string) => {
  const w = name.split(/\s+/);
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};
