"use client";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type Job = { tag: string; company: string; role: string; time: string; points: string[]; chips: string[]; lines: string[] };

// decorative background lines (not meant to be read)
const CODE = [
  "from django.urls import path, include",
  "from rest_framework import viewsets",
  "",
  "class ItemViewSet(viewsets.ModelViewSet):",
  "    queryset = Item.objects.all()",
  "    serializer_class = ItemSerializer",
  "",
  "urlpatterns = [",
  "    path('api/login/', LoginView.as_view()),",
  "    path('api/items/', include(router.urls)),",
  "]",
  "",
  "def get(self, request):",
  "    data = serializer.data",
  "    return Response(data, status=200)",
  "",
];
const TESTS = [
  "TEST  login with a valid user ........... PASS",
  "TEST  GET /api/items returns 200 ......... PASS",
  "BUG   #12  save button does nothing ... REPORTED",
  "TEST  empty form shows an error ......... PASS",
  "TEST  invalid token returns 401 ......... PASS",
  "BUG   #13  date shown in wrong format . REPORTED",
  "TEST  search returns matching items ..... PASS",
  "",
];

// change the words here any time (add dates to `time` when you have them)
const LEFT: Job = {
  tag: "Backend",
  company: "Rooman Technologies",
  role: "Backend Developer Intern",
  time: "3 months",
  points: [
    "Built backend features with Python and Django.",
    "Developed and integrated RESTful APIs, and worked on database integration and data handling.",
    "Explored authentication, implemented backend workflows, and debugged and tested the application.",
  ],
  chips: ["Python", "Django", "REST APIs", "Database"],
  lines: CODE,
};
const RIGHT: Job = {
  tag: "Product & Quality",
  company: "Webnique Digital Solutions Pvt. Ltd.",
  role: "Product Development & Software Engineering Intern",
  time: "3 months",
  points: [
    "Contributed to web application features using Python, Java, SQL/MySQL and REST APIs.",
    "Ran functional and API testing, and identified, documented and reported bugs.",
    "Gained hands-on experience with the software development lifecycle while collaborating with the team.",
  ],
  chips: ["Python", "Java", "MySQL", "REST APIs", "Testing"],
  lines: TESTS,
};

function Panel({ job, compact, dark }: { job: Job; compact: boolean; dark: boolean }) {
  const accent = dark ? "text-mustard" : "text-forest";
  const chip = dark ? "border-mustard/40 bg-mustard/10 text-cream" : "border-forest/30 bg-forest/10 text-forest";
  const dot = dark ? "bg-mustard" : "bg-forest";
  return (
    <div
      className={`relative flex h-full items-center overflow-hidden py-16 ${
        dark ? "bg-gradient-to-br from-pine to-forest text-white" : "bg-gradient-to-br from-[#eef4e6] to-mint text-ink"
      }`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 select-none overflow-hidden whitespace-pre font-mono text-[11px] leading-6 ${
          dark ? "text-mint/[0.07]" : "text-forest/[0.09]"
        }`}
      >
        {[...job.lines, ...job.lines, ...job.lines].join("\n")}
      </div>
      <div className={`relative w-full px-6 ${dark ? "md:pl-8 md:pr-16 lg:pl-16" : "md:pl-16 md:pr-8 lg:pr-16"}`}>
        <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${accent}`}>{job.tag}</p>
        <h3 className={`mt-3 font-display font-bold leading-tight ${compact ? "text-xl" : "text-3xl lg:text-4xl"}`}>{job.company}</h3>
        <p className="mt-2 font-medium">{job.role}</p>
        {!compact && (
          <>
            <p className="mt-1 text-sm opacity-70">{job.time}</p>
            <ul className="mt-6 space-y-3">
              {job.points.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed opacity-90">
                  <span aria-hidden className={`mt-2.5 size-1.5 shrink-0 rounded-full ${dot}`} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {job.chips.map((c) => (
                <span key={c} className={`rounded-full border px-3 py-1 text-xs font-semibold ${chip}`}>{c}</span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const pos = useRef({ v: 50 });
  const dragging = useRef(false);
  const touched = useRef(false);
  const nudgeTl = useRef<gsap.core.Timeline | null>(null);
  const [p, setP] = useState(50);
  const [hint, setHint] = useState(true);

  const sync = () => setP(pos.current.v);

  const markTouched = () => {
    touched.current = true;
    nudgeTl.current?.kill();
    setHint(false);
  };

  const moveTo = (v: number) => {
    gsap.to(pos.current, { v: Math.max(30, Math.min(70, v)), duration: 0.3, ease: "power2.out", onUpdate: sync, overwrite: true });
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const nudge = () => {
        if (touched.current) return;
        nudgeTl.current = gsap
          .timeline()
          .to(pos.current, { v: 44, duration: 0.6, ease: "power2.inOut", onUpdate: sync })
          .to(pos.current, { v: 56, duration: 0.9, ease: "power2.inOut", onUpdate: sync })
          .to(pos.current, { v: 50, duration: 0.6, ease: "power2.inOut", onUpdate: sync });
      };
      gsap
        .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 60%", once: true } })
        .from(".x-left", { xPercent: -100, duration: 1.1, ease: "power3.inOut" })
        .from(".x-right", { xPercent: 100, duration: 1.1, ease: "power3.inOut" }, 0)
        .from(".x-handle", { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2)" }, 0.9)
        .from(".x-label", { y: -16, opacity: 0, duration: 0.5 }, 1.0)
        .add(nudge, 1.5);
    });
  }, { scope: root });

  useEffect(() => {
    const v = pos.current;
    return () => {
      nudgeTl.current?.kill();
      gsap.killTweensOf(v);
    };
  }, []);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    gsap.killTweensOf(pos.current);
    markTouched();
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const v = Math.max(30, Math.min(70, ((e.clientX - r.left) / r.width) * 100));
    pos.current.v = v;
    setP(v);
  };
  const onUp = () => {
    dragging.current = false;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : e.key === "Home" ? 50 - pos.current.v : 0;
    if (!step) return;
    e.preventDefault();
    markTouched();
    moveTo(pos.current.v + step);
  };

  return (
    <section ref={root} id="experience" className="relative overflow-hidden bg-pine">
      {/* wide screens: a split screen with a draggable handle */}
      <div ref={box} className="relative hidden h-screen min-h-[640px] md:flex">
        <div className="x-left h-full flex-none" style={{ width: `${p}%` }}>
          <Panel job={LEFT} compact={p < 40} dark />
        </div>
        <div className="x-right h-full flex-none" style={{ width: `${100 - p}%` }}>
          <Panel job={RIGHT} compact={p > 60} dark={false} />
        </div>

        <div className="absolute inset-y-0 z-20 w-0" style={{ left: `${p}%` }}>
          <div aria-hidden className="absolute inset-y-0 -left-px w-0.5 bg-mustard shadow-[0_0_24px_rgba(229,184,92,0.8)]" />
          <div className="x-label absolute left-0 top-24 -ml-24 flex w-48 justify-center">
            <span className="rounded-full bg-mustard px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-pine">Experience</span>
          </div>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Move the divider between Rooman Technologies and Webnique Digital Solutions"
            aria-valuemin={30}
            aria-valuemax={70}
            aria-valuenow={Math.round(p)}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
            className="x-handle absolute left-0 top-1/2 -ml-6 -mt-6 grid size-12 cursor-ew-resize touch-none place-items-center rounded-full bg-mustard text-pine shadow-[0_0_30px_rgba(229,184,92,0.6)] transition-shadow hover:shadow-[0_0_44px_rgba(229,184,92,0.9)]"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </div>
          {hint && (
            <div className="absolute left-0 top-1/2 -ml-20 mt-10 flex w-40 justify-center">
              <span className="rounded-full bg-pine/80 px-3 py-1 text-xs text-cream backdrop-blur">Drag to explore</span>
            </div>
          )}
        </div>
      </div>

      {/* small screens: two stacked cards */}
      <div className="md:hidden">
        <div className="bg-pine px-6 pb-2 pt-24 text-center">
          <h2 className="text-3xl font-bold text-mustard">Experience</h2>
        </div>
        <Panel job={LEFT} compact={false} dark />
        <Panel job={RIGHT} compact={false} dark={false} />
      </div>
    </section>
  );
}
