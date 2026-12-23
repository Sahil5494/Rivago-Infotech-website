/* One icon per role family (lib/role-families.ts), drawn like IndustryIcon. */
const P = { strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round", fill: "none", stroke: "var(--accent)" } as const;

const PATHS: Record<string, React.ReactNode> = {
  // a database
  data: <><ellipse cx="11" cy="5.5" rx="7" ry="2.6" {...P} /><path d="M4 5.5v11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-11M4 11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" {...P} /></>,
  // layers
  backend: <path d="M11 3l8 4-8 4-8-4 8-4zM3 11l8 4 8-4M3 15l8 4 8-4" {...P} />,
  // a network of nodes
  ai: <><circle cx="11" cy="11" r="2.6" {...P} /><circle cx="4.5" cy="5" r="1.8" {...P} /><circle cx="17.5" cy="5" r="1.8" {...P} /><circle cx="4.5" cy="17" r="1.8" {...P} /><circle cx="17.5" cy="17" r="1.8" {...P} /><path d="M5.8 6.2l3.3 3M16.2 6.2l-3.3 3M5.8 15.8l3.3-3M16.2 15.8l-3.3-3" {...P} /></>,
  // a cloud
  cloud: <path d="M6.5 17.5a4 4 0 01-.6-7.95 5.3 5.3 0 0110.3-.6 4.3 4.3 0 01-.7 8.55z" {...P} />,
  // a browser window and a phone
  frontend: <><path d="M11 16.5H4a1.5 1.5 0 01-1.5-1.5V5.5A1.5 1.5 0 014 4h12a1.5 1.5 0 011.5 1.5V7M2.5 7.8H11" {...P} /><rect x="13" y="9" width="6.5" height="10" rx="1.4" {...P} /><path d="M15.7 16.8h1.1" {...P} /></>,
  // a pen on a page
  product: <><path d="M17.5 12v5a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 17V6A1.5 1.5 0 015 4.5h5" {...P} /><path d="M9 13l.6-2.8L16.4 3.4l2.2 2.2-6.8 6.8L9 13z" {...P} /></>,
  // a ticked checklist
  qa: <><rect x="4" y="3" width="14" height="16" rx="2" {...P} /><path d="M7 8l1.2 1.2L10.4 7M7 13.5l1.2 1.2 2.2-2.2M13 8.3h2.3M13 13.8h2.3" {...P} /></>,
  // a shield
  security: <path d="M11 2.8l7 2.6v5c0 4.2-2.9 7.2-7 8.8-4.1-1.6-7-4.6-7-8.8v-5l7-2.6zM8 11l2.2 2.2L14.2 9" {...P} />,
};

export default function RoleIcon({ name }: { name: string }) {
  return <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">{PATHS[name]}</svg>;
}
