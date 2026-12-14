"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type Status = "Completed" | "Live" | "In progress";
type Project = {
  name: string;
  status: Status;
  summary: string;
  features: string[];
  chips: string[];
  github: string; // paste your GitHub link between the quotes (leave "" to hide the button)
  live: string; // paste a live demo link (leave "" to hide the button)
  image: string; // e.g. "/projects/donlearn.png" (leave "" to show the green placeholder)
};

const PROJECTS: Project[] = [
  {
    name: "DONLEARN",
    status: "Completed",
    summary:
      "An AI-powered learning management system with separate dashboards for students and teachers. Teachers upload PDFs and the platform generates quizzes automatically, runs timed tests, grades them and produces performance reports. A built-in AI chatbot answers study questions.",
    features: [
      "Separate logins and dashboards for students and teachers",
      "PDF upload and document management",
      "AI-generated quizzes from uploaded material",
      "Timed quizzes with automatic grading",
      "Performance dashboards and downloadable reports",
      "AI chatbot for learning questions",
      "Student and teacher communication",
    ],
    chips: ["Python", "Flask", "HTML", "CSS", "JavaScript", "AI Integration"],
    github: "",
    live: "",
    image: "",
  },
  {
    name: "Hostel Student Management System",
    status: "Completed",
    summary:
      "A web platform that digitises hostel administration. Students and wardens each get their own dashboard with role-based access, and the system handles student management, leave requests and meal attendance through REST APIs.",
    features: [
      "Role-based login for students and wardens",
      "A separate dashboard for each role",
      "Student management",
      "Leave request management",
      "Meal attendance tracking",
      "REST APIs built with Django REST Framework",
      "Responsive React and Tailwind interface",
    ],
    chips: ["Python", "Django", "Django REST Framework", "React.js", "Tailwind CSS"],
    github: "",
    live: "",
    image: "",
  },
  {
    name: "Tinyverse",
    status: "Live",
    summary:
      "A web app for sharing personalised moments. The sender chooses a character and occasion, adds a message and photos or video, and gets a shareable link. The recipient opens an animated multi-screen experience and can send a reply back.",
    features: [
      "Choose a character, an occasion and write a message",
      "Add photos or a video to the moment",
      "Share it with a single link",
      "Animated multi-screen experience for the receiver",
      "A gift box reveal and a memories screen",
      "The receiver can send a reply back",
    ],
    chips: ["Next.js", "Supabase", "Vercel"],
    github: "",
    live: "",
    image: "",
  },
  {
    name: "Volume Control Using Hand Gestures",
    status: "Completed",
    summary:
      "A touchless volume controller. The camera reads predefined hand gestures and turns them into volume up and down commands, so you can control audio without touching the device.",
    features: [
      "Controls system volume without touching the device",
      "Reads hand gestures through the camera",
      "Image processing and gesture recognition",
      "Predefined gestures to raise and lower the volume",
      "Machine learning techniques for gesture identification",
    ],
    chips: ["Python", "Computer Vision", "Machine Learning"],
    github: "",
    live: "",
    image: "",
  },
  {
    name: "StudentHub",
    status: "In progress",
    summary:
      "A student collaboration platform where students post doubts, share notes, earn coins for helping and climb leaderboards.",
    features: [
      "Post doubts and get help from other students",
      "Share and browse study notes",
      "Coin rewards for helping others",
      "Leaderboards to keep things motivating",
    ],
    chips: ["Next.js", "Supabase", "Tailwind CSS"],
    github: "",
    live: "",
    image: "",
  },
];

function Badge({ s }: { s: Status }) {
  const base = "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider";
  if (s === "Live")
    return (
      <span className={`${base} border-[#7ee08f]/50 bg-[#7ee08f]/10 text-[#7ee08f]`}>
        <span className="relative inline-flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#7ee08f] opacity-70 motion-reduce:animate-none" />
          <span className="relative inline-flex size-1.5 rounded-full bg-[#7ee08f]" />
        </span>
        Live
      </span>
    );
  if (s === "In progress") return <span className={`${base} border-mustard/50 bg-mustard/10 text-mustard`}>In progress</span>;
  return <span className={`${base} border-mint/40 bg-mint/10 text-mint`}>Completed</span>;
}

const icon = { className: "size-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

// everything about one project: preview, status, summary, features, chips, buttons
function Detail({ p, i, swap }: { p: Project; i: number; swap?: boolean }) {
  const s = swap ? "p-swap " : "";
  const num = String(i + 1).padStart(2, "0");
  return (
    <div>
      <div className={`${s}overflow-hidden rounded-2xl border border-white/10 bg-pine/60 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]`}>
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink/50 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-cream/30" />
          <span className="size-2.5 rounded-full bg-cream/30" />
          <span className="size-2.5 rounded-full bg-cream/30" />
        </div>
        <div className="relative aspect-[3/1]">
          {p.image ? (
            <Image src={p.image} alt={`${p.name} preview`} fill sizes="(min-width: 768px) 40rem, 100vw" className="object-cover object-top" />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-forest via-sage/50 to-pine p-4 text-center">
              <div>
                <p className="font-display text-3xl font-extrabold text-mustard/80">{num}</p>
                <p className="mt-3 font-display text-3xl font-bold leading-tight text-cream md:text-4xl">{p.name}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`${s}mt-6 flex items-center gap-3`}>
        <Badge s={p.status} />
        <span className="text-sm text-cream/50">Project {num}</span>
      </div>
      <h3 className={`${s}mt-3 text-2xl font-bold ${swap ? "sr-only" : ""}`}>{p.name}</h3>
      <p className={`${s}mt-4 leading-relaxed text-cream/75`}>{p.summary}</p>
      <div className={`${s}mt-6`}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mustard">Key features</p>
        <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm leading-snug text-cream/80 sm:grid-cols-2">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-mustard" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m5 12 5 5 9-10" />
              </svg>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className={`${s}mt-6 flex flex-wrap gap-2`}>
        {p.chips.map((c) => (
          <span key={c} className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold text-cream">{c}</span>
        ))}
      </div>
      <div className={`${s}mt-6 flex flex-wrap items-center gap-3`}>
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-mustard px-6 py-3 text-sm font-bold text-pine transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(229,184,92,0.8)]"
          >
            <svg {...icon}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></svg>
            GitHub
          </a>
        )}
        {p.live && (
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-mustard/70 px-6 py-3 text-sm font-bold transition-[translate,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-mustard/10"
          >
            Live demo
            <svg {...icon}><path d="M7 17 17 7M8 7h9v9" /></svg>
          </a>
        )}
        {!p.github && !p.live && <span className="text-sm text-cream/50">Links coming soon</span>}
      </div>
    </div>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const first = useRef(true);
  const [idx, setIdx] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 65%", once: true } })
        .from(".p-head", { y: 30, opacity: 0, duration: 0.8 })
        .from(".p-row", { x: -40, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.3)
        .from(".p-panel", { x: 40, opacity: 0, duration: 0.9 }, 0.4);
    });
  }, { scope: root });

  // when another project is picked, its details slide in
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(".p-active .p-swap", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power2.out" });
  }, [idx]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (idx + (e.key === "ArrowDown" ? 1 : PROJECTS.length - 1)) % PROJECTS.length;
    setIdx(n);
    rows.current[n]?.focus();
  };

  return (
    <section ref={root} id="projects" className="glow relative flex min-h-screen items-center overflow-x-clip px-6 pb-16 pt-24 md:px-10 lg:px-12">
      <div className="mx-auto w-full max-w-[90rem]">
        {/* small screens: heading on top */}
        <div className="p-head text-center md:hidden">
          <p className="text-sm font-medium tracking-wide text-cream/70">What I’ve built</p>
          <h2 className="mt-1 text-3xl font-bold text-mustard">Projects</h2>
        </div>

        {/* wide screens: heading and list on the left (they stay in view), details on the right */}
        <div className="hidden gap-10 md:grid md:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="self-start md:sticky md:top-28 md:max-w-[34rem]">
            <div className="p-head mb-6">
              <p className="text-sm font-medium tracking-wide text-cream/70">What I’ve built</p>
              <h2 className="mt-1 text-4xl font-bold text-mustard">Projects</h2>
            </div>
            <div role="tablist" aria-orientation="vertical" aria-label="Projects" onKeyDown={onKey}>
              {PROJECTS.map((p, i) => {
                const on = i === idx;
                return (
                  <button
                    key={p.name}
                    ref={(el) => {
                      rows.current[i] = el;
                    }}
                    role="tab"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setIdx(i)}
                    onClick={() => setIdx(i)}
                    className={`p-row flex w-full items-center gap-3 border-l-2 py-3.5 pl-4 pr-2 text-left transition-colors duration-300 ${
                      on ? "border-mustard" : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <span className={`w-11 shrink-0 font-display text-3xl font-bold transition-colors duration-300 ${on ? "text-mustard" : "text-cream/40"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-base font-semibold leading-snug transition-colors duration-300 ${on ? "text-white" : "text-cream/60"}`}>{p.name}</span>
                    <span className="ml-auto shrink-0">
                      <Badge s={p.status} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div role="tabpanel" className="p-panel grid rounded-3xl border border-white/10 bg-forest/60 p-6 backdrop-blur-sm lg:p-8">
            {PROJECTS.map((p, i) => (
              <div key={p.name} aria-hidden={i !== idx} className={`[grid-area:1/1] ${i === idx ? "p-active" : "invisible"}`}>
                <Detail p={p} i={i} swap />
              </div>
            ))}
          </div>
        </div>

        {/* small screens: stacked cards */}
        <div className="mt-10 grid gap-6 md:hidden">
          {PROJECTS.map((p, i) => (
            <div key={p.name} className="rounded-3xl border border-white/10 bg-forest/60 p-5">
              <Detail p={p} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}