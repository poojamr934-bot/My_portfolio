"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { sparkBurst } from "./sparkle";

const STAGES = [
  { title: "The foundation", school: "KMS Govt High School, Balliganuru", course: "SSLC (10th Grade)", years: "2019 – 2020", value: "89.28%", label: "Marks", tint: "rgba(31,90,72,0.55)", at: "20% 60%" },
  { title: "The exploration", school: "Mountain View PU College, Chikkamagaluru", course: "Pre-University Course (12th Grade)", years: "2021 – 2022", value: "93%", label: "Marks", tint: "rgba(24,84,98,0.5)", at: "50% 40%" },
  {
    title: "The engineer",
    school: "Don Bosco Institute of Technology, Bengaluru",
    course: "B.E. in Computer Science and Engineering",
    years: "2022 – 2026",
    value: "9.08",
    label: "CGPA",
    tint: "rgba(66,98,52,0.5)",
    at: "80% 55%",
  },
];

// one jagged edge shared by both halves of the screen
const EDGE = [[52, 0], [48, 8], [53, 17], [47, 28], [52, 40], [48, 52], [53, 63], [47, 75], [52, 86], [49, 100]];
const pts = (a: number[][]) => a.map(([x, y]) => `${x}% ${y}%`).join(",");
const LEFT = `polygon(0 0,${pts(EDGE)},0 100%)`;
const RIGHT = `polygon(100% 0,100% 100%,${pts([...EDGE].reverse())})`;

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const HIDE = "inset(0 100% 0 0)";
const SHOW = "inset(0 0% 0 0)";

export default function EducationScroll() {
  const root = useRef<HTMLElement>(null);
  const cur = useRef(0);
  const startX = useRef(0);
  const [opened, setOpened] = useState(false);
  const [idx, setIdx] = useState(0);

  const write = (i: number, instant = false) => {
    const q = `.e-c${i} .ink`;
    gsap.killTweensOf(q);
    if (instant) return gsap.set(q, { clipPath: SHOW });
    gsap.fromTo(q, { clipPath: HIDE }, { clipPath: SHOW, duration: 0.6, stagger: 0.35, ease: "power1.inOut", delay: 0.3 });
  };

  const tearSparks = () => {
    const r = root.current?.getBoundingClientRect();
    if (!r) return;
    const top = Math.max(r.top, 0);
    const bottom = Math.min(r.bottom, window.innerHeight);
    sparkBurst(28, () => [r.left + r.width * 0.5 + (Math.random() - 0.5) * 40, top + Math.random() * (bottom - top)], 80);
  };

  const open = () => {
    setOpened(true);
    if (still()) {
      gsap.set(".e-pl,.e-pr,.e-intro", { autoAlpha: 0 });
      gsap.set(".e-layer", { autoAlpha: 1 });
      return write(0, true);
    }
    gsap
      .timeline()
      .to(".e-intro", { autoAlpha: 0, y: -12, duration: 0.35 })
      .to(".e-pl", { x: -14, duration: 0.3, ease: "power2.out" }, "<")
      .to(".e-pr", { x: 14, duration: 0.3, ease: "power2.out" }, "<")
      .set(".e-layer", { autoAlpha: 1 })
      .add(tearSparks)
      .to(".e-pl", { xPercent: -108, x: 0, duration: 1.1, ease: "power3.inOut" })
      .to(".e-pr", { xPercent: 108, x: 0, duration: 1.1, ease: "power3.inOut" }, "<")
      .add(() => write(0));
  };

  const close = () => {
    setOpened(false);
    cur.current = 0;
    setIdx(0);
    gsap.killTweensOf(".ink");
    gsap.set(".ink", { clipPath: HIDE });
    if (still()) {
      gsap.set(".e-pl,.e-pr,.e-intro", { autoAlpha: 1, xPercent: 0, x: 0, y: 0 });
      gsap.set(".e-layer", { autoAlpha: 0 });
      return gsap.set(".e-track", { xPercent: 0 });
    }
    gsap
      .timeline()
      .to(".e-pl", { xPercent: 0, duration: 0.9, ease: "power3.inOut" })
      .to(".e-pr", { xPercent: 0, duration: 0.9, ease: "power3.inOut" }, "<")
      .set(".e-layer", { autoAlpha: 0 })
      .set(".e-track", { xPercent: 0 })
      .to(".e-intro", { autoAlpha: 1, y: 0, duration: 0.4 });
  };

  const go = (n: number) => {
    const i = Math.max(0, Math.min(STAGES.length - 1, n));
    if (i === cur.current) return;
    cur.current = i;
    setIdx(i);
    gsap.to(".e-track", { xPercent: -i * (100 / STAGES.length), duration: still() ? 0 : 0.9, ease: "power3.inOut" });
    write(i, still());
  };

  useEffect(() => {
    if (!opened) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(cur.current + 1);
      if (e.key === "ArrowLeft") go(cur.current - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [opened]);

  const btn = "rounded-md border border-white/25 px-5 py-2.5 text-sm font-medium text-white/90 transition hover:border-leaf hover:text-white disabled:opacity-30 disabled:hover:border-white/25";

  return (
    <section ref={root} id="education" className="relative min-h-screen overflow-hidden bg-night">
      {/* the education chapters, hidden until the screen splits */}
      <div
        className="e-layer invisible relative touch-pan-y select-none"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          const d = e.clientX - startX.current;
          if (Math.abs(d) > 70) go(cur.current + (d < 0 ? 1 : -1));
        }}
      >
        <div className="e-track flex w-[300%]">
          {STAGES.map((s, i) => (
            <div key={s.school} className={`e-c${i} relative flex min-h-screen w-1/3 items-center px-6 pb-44 pt-32 md:px-16`}>
              <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(60% 70% at ${s.at}, ${s.tint}, transparent 70%)` }} />
              <div className="relative mx-auto w-full max-w-6xl">
                <p className="ink font-hand text-4xl text-leaf">{s.title}</p>
                <h3 className="ink mt-3 text-[clamp(1.25rem,2.6vw,2.25rem)] font-extrabold leading-tight md:whitespace-nowrap">{s.school}</h3>
                <p className="ink mt-5 text-xl text-white/85">{s.course}</p>
                <p className="ink text-white/55">{s.years}</p>
                <p className="ink mt-8 text-6xl font-extrabold [text-shadow:0_0_40px_#5fb59c77] md:text-8xl">
                  {s.value}
                  <span className="ml-4 text-xl font-medium text-leaf">{s.label}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-6">
          <div className="relative flex w-64 items-center justify-between">
            <span aria-hidden className="absolute inset-x-0 h-px bg-rose/50" />
            {STAGES.map((s, i) => (
              <button
                key={s.school}
                onClick={() => go(i)}
                aria-label={`Go to ${s.course}`}
                className={`relative size-5 rounded-full border-2 border-rose transition ${i <= idx ? "bg-rose" : "bg-night"} ${i === idx ? "ring-4 ring-white/30" : ""}`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button className={btn} disabled={idx === 0} onClick={() => go(idx - 1)}>Previous</button>
            <button className={btn} disabled={idx === STAGES.length - 1} onClick={() => go(idx + 1)}>Next</button>
            <button className={btn} onClick={close}>Close</button>
          </div>
        </div>
      </div>

      {/* the screen: two halves that tear apart */}
      <div aria-hidden className="e-pl glow absolute inset-0 z-20" style={{ clipPath: LEFT }} />
      <div aria-hidden className="e-pr glow absolute inset-0 z-20" style={{ clipPath: RIGHT }} />
      <div className="e-intro absolute inset-0 z-40 flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h2 className="text-4xl font-extrabold md:text-6xl">Explore my education</h2>
        <p className="max-w-md text-white/65">Three schools, in the order I attended them.</p>
        <button onClick={open} disabled={opened} className="rounded-md bg-moss px-7 py-3.5 text-sm font-semibold transition hover:bg-[#37705f]">
          Click here
        </button>
      </div>
    </section>
  );
}
