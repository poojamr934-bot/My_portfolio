"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type Item = { name: string; group: string; info: string };

// inner ring
const SKILLS: Item[] = [
  { name: "Python", group: "Programming", info: "Backend internship at Rooman (Django, REST APIs), plus DONLEARN and the gesture volume controller." },
  { name: "Java", group: "Programming", info: "Product development internship at Webnique." },
  { name: "MySQL", group: "Data", info: "Database integration in the hostel system and at Webnique." },
  { name: "Operating Systems", group: "Core concepts", info: "A core subject in my B.E. at Don Bosco." },
  { name: "HTML & CSS", group: "Web foundations", info: "Basics, used in my web projects." },
  { name: "Manual Testing", group: "Quality", info: "Functional and API testing at Webnique." },
  { name: "Reporting", group: "Quality", info: "Finding, documenting and reporting bugs." },
];
// outer ring
const TOOLS: Item[] = [
  { name: "Git & GitHub", group: "Tools", info: "Version control for my projects." },
  { name: "VS Code", group: "Tools", info: "My everyday code editor." },
  { name: "MS Excel", group: "Tools", info: "Organising data and tracking tests." },
  { name: "Canva", group: "Tools", info: "Designing graphics and slides." },
];
const ALL = [...SKILLS, ...TOOLS];
const GROUPS = Array.from(new Set(ALL.map((i) => i.group)));

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState<Item>(SKILLS[0]);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 65%", once: true } })
        .from(".s-head", { y: 30, opacity: 0, duration: 0.8 })
        .from(".s-ring", { opacity: 0, scale: 0.85, duration: 1, stagger: 0.2 }, 0.2)
        .from(".s-hub", { opacity: 0, scale: 0.8, duration: 0.9 }, 0.3)
        .from(".s-pop", { scale: 0, opacity: 0, duration: 0.5, stagger: 0.1, ease: "back.out(2)" }, 0.7);
    });
  }, { scope: root });

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const show = (it: Item) => {
    setItem(it);
    setOpen(true);
  };

  // one ring of pills; `cw` is the direction the ring turns, the pills turn the other way to stay upright
  const ring = (items: Item[], start: number, k: number, dur: string, cw: boolean, big: boolean) => (
    <div className={`${cw ? "orbit-cw" : "orbit-ccw"} pointer-events-none absolute inset-0`} style={{ "--dur": dur } as CSSProperties}>
      {items.map((it, i) => {
        const a = start + (i * 360) / items.length;
        const on = open && item.name === it.name;
        return (
          <div
            key={it.name}
            className="absolute left-1/2 top-1/2 grid size-0 place-items-center"
            style={{ transform: `rotate(${a}deg) translateX(calc(var(--s) * ${k}))` }}
          >
            <div style={{ transform: `rotate(${-a}deg)` }}>
              <div className={cw ? "orbit-ccw" : "orbit-cw"} style={{ "--dur": dur } as CSSProperties}>
                <div className="s-pop">
                  <button
                    type="button"
                    onPointerEnter={(e: PointerEvent<HTMLButtonElement>) => e.pointerType === "mouse" && show(it)}
                    onPointerLeave={(e: PointerEvent<HTMLButtonElement>) => e.pointerType === "mouse" && setOpen(false)}
                    onFocus={(e) => e.currentTarget.matches(":focus-visible") && show(it)}
                    onBlur={() => setOpen(false)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if ((e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse") return;
                      if (open && item.name === it.name) setOpen(false);
                      else show(it);
                    }}
                    style={{ fontSize: big ? "clamp(11px, calc(var(--s) * 0.026), 14px)" : "clamp(10px, calc(var(--s) * 0.022), 12px)" }}
                    className={`pointer-events-auto whitespace-nowrap rounded-full border font-semibold backdrop-blur-sm transition duration-300 ${
                      big ? "px-[1.15em] py-[0.55em]" : "px-[1em] py-[0.5em]"
                    } ${
                      on
                        ? "scale-110 border-mustard bg-mustard text-pine shadow-[0_0_30px_rgba(229,184,92,0.5)]"
                        : "border-mint/40 bg-forest/80 text-cream hover:border-mustard/70"
                    }`}
                  >
                    {it.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section ref={root} id="skills" className="glow relative flex min-h-screen items-center overflow-hidden px-6 pb-5 pt-24 md:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="s-head text-center">
          <p className="text-sm font-medium tracking-wide text-cream/70">What I work with</p>
          <h2 className="mt-1 text-3xl font-bold text-mustard md:text-4xl">Skills</h2>
        </div>

        {/* wide screens: skills orbiting my photo */}
        <div
          className="relative mx-auto mt-4 hidden md:block"
          style={
            {
              "--s": "clamp(440px, min(88vw, calc(100vh - 175px)), 700px)",
              "--play": open ? "paused" : "running",
              width: "var(--s)",
              height: "var(--s)",
            } as CSSProperties
          }
          onClick={() => setOpen(false)}
        >
          <div aria-hidden className="s-ring absolute inset-0 m-auto h-[68%] w-[68%] rounded-full border border-mint/15" />
          <div aria-hidden className="s-ring absolute inset-0 m-auto h-[92%] w-[92%] rounded-full border border-mint/10" />

          <div className="s-hub absolute inset-0 m-auto size-[37%] overflow-hidden rounded-full border-2 border-mustard/60 bg-gradient-to-br from-forest to-sage shadow-[0_0_60px_rgba(229,184,92,0.25)]">
            <Image
              src="/pooja.png"
              alt="Pooja M R"
              fill
              sizes="260px"
              className={`object-cover object-top transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}
            />
            <div
              aria-live="polite"
              className={`absolute inset-0 grid place-content-center gap-1 bg-pine/95 p-[9%] text-center transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
            >
              <p className="font-semibold uppercase tracking-widest text-mustard" style={{ fontSize: "clamp(9px, calc(var(--s) * 0.017), 12px)" }}>{item.group}</p>
              <p className="font-display font-bold" style={{ fontSize: "clamp(15px, calc(var(--s) * 0.04), 22px)" }}>{item.name}</p>
              <p className="leading-snug text-cream/80" style={{ fontSize: "clamp(10px, calc(var(--s) * 0.022), 12.5px)" }}>{item.info}</p>
            </div>
          </div>

          {ring(SKILLS, -90, 0.34, "60s", true, true)}
          {ring(TOOLS, -45, 0.46, "90s", false, false)}
        </div>

        {/* small screens: a simple list of groups */}
        <div className="md:hidden">
          <div className="relative mx-auto mt-8 size-36 overflow-hidden rounded-full border-2 border-mustard/60 bg-gradient-to-br from-forest to-sage">
            <Image src="/pooja.png" alt="Pooja M R" fill sizes="144px" className="object-cover object-top" />
          </div>
          <div className="mt-10 grid gap-4">
            {GROUPS.map((g) => (
              <div key={g} className="rounded-2xl border border-white/10 bg-forest/70 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-mustard">{g}</h3>
                <ul className="mt-3 space-y-3">
                  {ALL.filter((i) => i.group === g).map((i) => (
                    <li key={i.name}>
                      <p className="font-semibold">{i.name}</p>
                      <p className="text-sm text-cream/70">{i.info}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
