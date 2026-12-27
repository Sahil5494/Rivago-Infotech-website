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
  // a heart with a pulse
  nursing: <><path d="M11 18.6S3.2 14 3.2 8.7A4.1 4.1 0 0111 6.9a4.1 4.1 0 017.8 1.8c0 5.3-7.8 9.9-7.8 9.9z" {...P} /><path d="M6.4 11h2.4l1.3-2.3 1.9 4.2 1.2-1.9h2.4" {...P} /></>,
  // a flask
  trials: <path d="M8.5 3h5M9.4 3v5.4L4.6 16.6A1.6 1.6 0 006 19h10a1.6 1.6 0 001.4-2.4L12.6 8.4V3M6.8 13.2h8.4" {...P} />,
  // bars over a trend
  clindata: <path d="M3 19h16M6 16v-4M11 16V8.5M16 16v-6M5 8.2l4-3 4 1.6 4.5-3.6" {...P} />,
  // a stamped page
  regulatory: <><path d="M16.5 11V6.8L12.7 3H6.2A1.2 1.2 0 005 4.2v13.6A1.2 1.2 0 006.2 19H10M12.5 3v4h4M8 10.5h4M8 13.5h2.5" {...P} /><circle cx="15" cy="15.6" r="3.4" {...P} /><path d="M13.7 15.7l.9.9 1.7-1.8" {...P} /></>,
  // a seal
  gmp: <><circle cx="11" cy="8.6" r="5.4" {...P} /><path d="M8.9 8.7l1.5 1.5 2.8-3M7.8 13l-1.3 6 4.5-2.3L15.5 19l-1.3-6" {...P} /></>,
  // a capsule
  safety: <><rect x="1.9" y="7.4" width="18.2" height="7.2" rx="3.6" transform="rotate(-45 11 11)" {...P} /><path d="M8.5 8.5l5 5" {...P} /></>,
  // a shield
  security: <path d="M11 2.8l7 2.6v5c0 4.2-2.9 7.2-7 8.8-4.1-1.6-7-4.6-7-8.8v-5l7-2.6zM8 11l2.2 2.2L14.2 9" {...P} />,
};

export default function RoleIcon({ name }: { name: string }) {
  return <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">{PATHS[name]}</svg>;
}
