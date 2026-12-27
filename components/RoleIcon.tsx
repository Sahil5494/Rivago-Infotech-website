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
  // the eight practices after healthcare: named for what they draw
  scales: <path d="M11 3v16M7 19h8M4.5 5.5h13M4.5 5.5L2 12h5L4.5 5.5zM17.5 5.5L15 12h5l-2.5-6.5zM2 12a2.5 2.5 0 005 0M15 12a2.5 2.5 0 005 0" {...P} />,
  lock: <><rect x="4" y="9.5" width="14" height="9.5" rx="2" {...P} /><path d="M7.2 9.5V7a3.8 3.8 0 017.6 0v2.5M11 13v2.6" {...P} /></>,
  folder: <path d="M3 17V5.5A1.5 1.5 0 014.5 4H8.5l2 2.5h7A1.5 1.5 0 0119 8v9a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 013 17zM7 11.5h8M7 14.5h5" {...P} />,
  court: <path d="M3 8.5L11 3.5l8 5H3zM5.5 8.5V16M9.2 8.5V16M12.8 8.5V16M16.5 8.5V16M3 18.5h16M4 16h14" {...P} />,
  calculator: <><rect x="4.5" y="3" width="13" height="16" rx="2" {...P} /><path d="M7.5 6.5h7v2.5h-7zM8 12.5h.1M11 12.5h.1M14 12.5h.1M8 15.7h.1M11 15.7h.1M14 15.7h.1" {...P} /></>,
  search: <><circle cx="9.5" cy="9.5" r="6" {...P} /><path d="M14 14l5 5M7 9.8l1.8 1.8 3.4-3.8" {...P} /></>,
  coins: <><ellipse cx="8" cy="7" rx="5" ry="2.3" {...P} /><path d="M3 7v4c0 1.3 2.2 2.3 5 2.3M3 11v4c0 1.3 2.2 2.3 5 2.3M13 7v1.5" {...P} /><ellipse cx="14" cy="11.5" rx="5" ry="2.3" {...P} /><path d="M9 11.5v5c0 1.3 2.2 2.3 5 2.3s5-1 5-2.3v-5M9 14c0 1.3 2.2 2.3 5 2.3s5-1 5-2.3" {...P} /></>,
  people: <><circle cx="8" cy="7.5" r="3" {...P} /><path d="M2.5 18c.3-3.3 2.5-5 5.5-5s5.2 1.7 5.5 5M14 4.8a3 3 0 010 5.5M15.5 13.3c2.3.5 3.8 2.1 4 4.7" {...P} /></>,
  org: <><rect x="8" y="3" width="6" height="4.5" rx="1.2" {...P} /><rect x="2.5" y="14" width="6" height="4.5" rx="1.2" {...P} /><rect x="13.5" y="14" width="6" height="4.5" rx="1.2" {...P} /><path d="M11 7.5v3.3M5.5 14v-3.2h11V14" {...P} /></>,
  recruit: <><circle cx="9" cy="7.5" r="3.5" {...P} /><path d="M2.5 18.5c.4-3.6 2.9-5.5 6.5-5.5 1.5 0 2.8.3 3.9 1M16.5 12.5v6M13.5 15.5h6" {...P} /></>,
  target: <><circle cx="10.5" cy="11.5" r="7.5" {...P} /><circle cx="10.5" cy="11.5" r="3.5" {...P} /><path d="M10.5 11.5l7-7M15 4.5V7h2.5l2-2H17V2.5l-2 2z" {...P} /></>,
  book: <path d="M11 6C9.3 4.7 6.5 4 3 4v12.5c3.5 0 6.3.7 8 2 1.7-1.3 4.5-2 8-2V4c-3.5 0-6.3.7-8 2zM11 6v12.5" {...P} />,
  plan: <><rect x="3" y="4.5" width="16" height="14.5" rx="2" {...P} /><path d="M3 9h16M7.5 2.8v3.2M14.5 2.8v3.2M7 12.5h4M11 15.5h4" {...P} /></>,
  truck: <><path d="M4.2 16H2.5V5.5h10.5V16H8M13 9h3.5l3 3.3V16h-1.7M13 16h1" {...P} /><circle cx="6.1" cy="16.3" r="1.9" {...P} /><circle cx="15.9" cy="16.3" r="1.9" {...P} /></>,
  warehouse: <path d="M3 19V8l8-4.5L19 8v11M6.5 19v-8h9v8M6.5 13.7h9M6.5 16.4h9" {...P} />,
  factory: <path d="M3 19V9.5l5 3v-3l5 3V4h3.5L18 12.5V19H3zM6.5 15.7h1.5M10.3 15.7h1.5M14 15.7h1.5" {...P} />,
  gear: <><circle cx="11" cy="11" r="5.6" {...P} /><circle cx="11" cy="11" r="2.2" {...P} /><path d="M11 2.8v2.6M11 16.6v2.6M2.8 11h2.6M16.6 11h2.6M5.2 5.2L7 7M15 15l1.8 1.8M16.8 5.2L15 7M7 15l-1.8 1.8" {...P} /></>,
  box: <path d="M11 3l7.5 4v8L11 19l-7.5-4V7L11 3zM3.5 7l7.5 4 7.5-4M11 11v8M7.2 5l7.5 4" {...P} />,
  bubble: <><path d="M5 4h9a2 2 0 012 2v4a2 2 0 01-2 2H9l-3.5 3v-3H5a2 2 0 01-2-2V6a2 2 0 012-2z" {...P} /><path d="M18.3 9.2A1.8 1.8 0 0119.5 11v3.5a1.8 1.8 0 01-1.8 1.8v2.5l-3-2.5h-3.5" {...P} /></>,
  smile: <><circle cx="11" cy="11" r="7.8" {...P} /><path d="M7.5 12.8c.8 1.4 2 2.2 3.5 2.2s2.7-.8 3.5-2.2M8.3 8.5v.1M13.7 8.5v.1" {...P} /></>,
  megaphone: <path d="M3 9v4h3l8.5 4V5L6 9H3zM6.5 13l1.2 5h2.5l-1-3.7M17.3 8.7a3.3 3.3 0 010 4.6" {...P} />,
  plane: <path d="M11 2.5c-.9 0-1.5 1.1-1.5 2.5v3.7L2.5 13v1.8l7-2v3.4l-2 1.5v1.3l3.5-.9 3.5.9v-1.3l-2-1.5v-3.4l7 2V13l-7-4.3V5c0-1.4-.6-2.5-1.5-2.5z" {...P} />,
  truss: <path d="M2.5 16.5h17L15.3 6.5H6.7L2.5 16.5zM6.7 6.5l4.3 10 4.3-10" {...P} />,
  antenna: <><circle cx="11" cy="8" r="1.7" {...P} /><path d="M11 9.7L7.5 19M11 9.7l3.5 9.3M8.7 15.8h4.6M7.5 11.3a4.8 4.8 0 010-6.6M14.5 4.7a4.8 4.8 0 010 6.6M4.9 13.3a8 8 0 010-10.6M17.1 2.7a8 8 0 010 10.6" {...P} /></>,
  chip: <><rect x="5.5" y="5.5" width="11" height="11" rx="1.8" {...P} /><rect x="8.7" y="8.7" width="4.6" height="4.6" rx=".8" {...P} /><path d="M8.5 5.5v-3M13.5 5.5v-3M8.5 19.5v-3M13.5 19.5v-3M5.5 8.5h-3M5.5 13.5h-3M19.5 8.5h-3M19.5 13.5h-3" {...P} /></>,
  route: <><circle cx="5" cy="16.5" r="2.2" {...P} /><circle cx="17" cy="5.5" r="2.2" {...P} /><path d="M7.2 16.5h7a2.75 2.75 0 000-5.5H7.8a2.75 2.75 0 010-5.5h7" {...P} /></>,
  battery: <><rect x="2.5" y="6.5" width="15" height="9" rx="2" {...P} /><path d="M19.5 9.5v3M10.8 8.3L8.3 11.3h3.4l-2.5 3" {...P} /></>,
  car: <><path d="M4.3 15.5H2.5v-3.8l2.2-.9L7 6.5h7.3l3 4.3 2.2.8v3.9h-1.8M8.1 15.5h5.8M4.7 10.8h12.6M10.7 6.5v4.3" {...P} /><circle cx="6.2" cy="15.6" r="1.9" {...P} /><circle cx="15.8" cy="15.6" r="1.9" {...P} /></>,
  eye: <><path d="M2.5 11S5.5 5.5 11 5.5 19.5 11 19.5 11 16.5 16.5 11 16.5 2.5 11 2.5 11z" {...P} /><circle cx="11" cy="11" r="2.6" {...P} /></>,
  globe: <><circle cx="11" cy="11" r="7.8" {...P} /><path d="M3.2 11h15.6M11 3.2c2.3 2.2 3.4 4.8 3.4 7.8s-1.1 5.6-3.4 7.8c-2.3-2.2-3.4-4.8-3.4-7.8S8.7 5.4 11 3.2z" {...P} /></>,
};

export default function RoleIcon({ name }: { name: string }) {
  return <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">{PATHS[name]}</svg>;
}
