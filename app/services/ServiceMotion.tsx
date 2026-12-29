"use client";

import { useEffect } from "react";

/* The Services page's own movement, on top of the site-wide fade-ins. Each
 * piece plays once, when it is scrolled to:
 *   - the example: the questions arrive one by one, then where they lead
 *   - the panel: the green runs across the four services, so a visitor sees
 *     that each column can be picked
 *   - Why Rivago: 90 and 500+ count up
 *   - the circle: draws itself, then one point pulses to say it can be clicked
 *
 * The keyframes are in globals.css and need no script. All this does is hold
 * a piece that is still below the screen (.svx-wait pauses it) and let it go
 * when it arrives, so with script off, or with reduced motion, everything is
 * simply there. */
const HELD = ".svx-story-x,.svx-cols,.svx-proof,.svx-strong,.svx-ev-ring";

export default function ServiceMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    let frame = 0;
    const later = (f: () => void, ms: number) => timers.push(window.setTimeout(f, ms));

    /* 90 and 500+: the figure is put back exactly as the page wrote it. */
    const figures = [...document.querySelectorAll<HTMLElement>(".svx-proof li b")]
      .map((el) => ({ el, text: el.textContent ?? "", to: Number(/^(\d{2,})\+?$/.exec(el.textContent ?? "")?.[1] ?? 0) }))
      .filter((x) => x.to > 0);
    const count = () => {
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 1400);
        for (const f of figures) f.el.textContent = k === 1 ? f.text : f.text.replace(/\d+/, String(Math.round(f.to * (1 - (1 - k) ** 3))));
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const tour = (cols: Element) => {
      const items = [...cols.children];
      cols.classList.add("touring");
      items.forEach((li, i) => later(() => { items.forEach((x) => x.classList.toggle("tour", x === li)); }, 500 + i * 520));
      later(() => { cols.classList.remove("touring"); items.forEach((x) => x.classList.remove("tour")); }, 500 + items.length * 520);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.classList.remove("svx-wait");
        if (e.target.matches(".svx-proof")) count();
        if (e.target.matches(".svx-cols") && window.matchMedia("(min-width: 1081px)").matches) tour(e.target);
      }
    }, { rootMargin: "0px 0px -22% 0px" });

    /* The keyframes began when the page painted, before this ran. Wind them
       back to the start (.svx-rewind drops them for one layout), then hold. */
    const held = [...document.querySelectorAll<HTMLElement>(HELD)].filter((el) => el.getBoundingClientRect().top >= window.innerHeight * 0.78);
    held.forEach((el) => el.classList.add("svx-rewind"));
    void document.body.offsetHeight;
    held.forEach((el) => { el.classList.replace("svx-rewind", "svx-wait"); io.observe(el); });
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(frame);
      for (const f of figures) f.el.textContent = f.text;
      document.querySelectorAll(".svx-wait").forEach((el) => el.classList.remove("svx-wait"));
    };
  }, []);
  return null;
}
