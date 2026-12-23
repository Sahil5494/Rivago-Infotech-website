/* Icons for the role families (lib/role-families), in IndustryIcon's style. */
const P = { strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" as const, stroke: "var(--accent)" };

const PATHS: Record<string, React.ReactNode> = {
  // joined nodes
  ai: <><circle cx="11" cy="4.5" r="2" {...P} /><circle cx="4.5" cy="15.5" r="2" {...P} /><circle cx="17.5" cy="15.5" r="2" {...P} /><circle cx="11" cy="11.5" r="2" {...P} /><path d="M11 6.5v3M9.3 12.6l-3 1.8M12.7 12.6l3 1.8" {...P} /></>,
  // a shield with a tick
  security: <><path d="M11 2.8l7 2.6v5.2c0 4.2-2.9 7-7 8.6-4.1-1.6-7-4.4-7-8.6V5.4l7-2.6z" {...P} /><path d="M8 11l2.2 2.2L14.2 9" {...P} /></>,
  // a passed checklist
  qa: <><rect x="3.5" y="3.5" width="15" height="15" rx="2.5" {...P} /><path d="M6.5 8l1.2 1.2L9.8 7M6.5 13.5l1.2 1.2 2.1-2.2M12.5 8.3h3M12.5 13.8h3" {...P} /></>,
  // a database
  data: <><ellipse cx="11" cy="5" rx="7" ry="2.6" {...P} /><path d="M4 5v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V5M4 11c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" {...P} /></>,
  // a cloud
  cloud: <path d="M6.2 17.5a4 4 0 01-.5-8 5.4 5.4 0 0110.4-1.2 4.6 4.6 0 01-.4 9.2H6.2z" {...P} />,
  // a browser and a phone
  frontend: <><path d="M12 16.5H4.5a2 2 0 01-2-2v-9a2 2 0 012-2h13a2 2 0 012 2V8M2.5 7.3h12" {...P} /><rect x="14.5" y="10" width="5" height="8.8" rx="1.2" {...P} /></>,
  // stacked layers
  backend: <><path d="M11 3l8 4-8 4-8-4 8-4z" {...P} /><path d="M3 11l8 4 8-4M3 15l8 4 8-4" {...P} /></>,
  // a pen
  product: <><path d="M4 18l1-4L14.6 4.4a1.6 1.6 0 012.3 0l.7.7a1.6 1.6 0 010 2.3L8 17l-4 1z" {...P} /><path d="M13 6l3 3" {...P} /></>,
};

export default function RoleIcon({ name }: { name: string }) {
  return <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">{PATHS[name] ?? PATHS.backend}</svg>;
}
