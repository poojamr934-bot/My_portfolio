"use client";
import Image from "next/image";
import { useRef } from "react";
import type { MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "mailto:poojamr934@gmail.com";

// the three points on the line; change the words here any time
const STEPS = [
  {
    title: "Learn",
    text: "B.E. in Computer Science, CGPA 9.08, Don Bosco Institute of Technology.",
    icon: <path d="m2 9 10-5 10 5-10 5L2 9ZM6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" />,
  },
  {
    title: "Build",
    text: "Two internships and three projects, from backend APIs to AI tools.",
    icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  },
  {
    title: "Grow",
    text: "Looking for a fresher developer role where I can keep learning and ship real products.",
    icon: <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />,
  },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: root.current, start: "top 65%", once: true } })
        .from(".a-head", { y: 30, opacity: 0, duration: 0.8 })
        .from(".a-photo", { opacity: 0, duration: 0.8 }, 0.1)
        .from(".a-badge", { y: 20, opacity: 0, duration: 0.6 }, 1.0)
        .from(".a-label", { x: 50, opacity: 0, duration: 0.7 }, 0.3)
        .from(".a-line", { scaleY: 0, transformOrigin: "top", duration: 1.4, ease: "power2.inOut" }, 0.5)
        .from(".a-node", { scale: 0, duration: 0.4, stagger: 0.4, ease: "back.out(2)" }, 0.5)
        .from(".a-step", { x: 40, opacity: 0, duration: 0.7, stagger: 0.4 }, 0.5)
        .from(".a-btn", { y: 20, opacity: 0, duration: 0.6 }, 2.0);
    });
  }, { scope: root });

  // scroll to a contact section if there is one, otherwise open an email
  const talk = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("contact");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={root} id="about" className="glow relative flex min-h-screen items-center overflow-hidden px-6 py-28 md:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="a-head text-center">
          <p className="text-sm font-medium tracking-wide text-cream/70">Get to know</p>
          <h2 className="mt-1 text-4xl font-bold text-mustard md:text-5xl">About Me</h2>
        </div>

        <div className="mt-14 grid items-center gap-16 md:grid-cols-[2fr_3fr] md:gap-20">
          {/* tilted photo card with the availability badge */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs md:max-w-sm">
            <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-4 rotate-[7deg] rounded-[2rem] bg-gradient-to-br from-mint/50 to-sage/40" />
            <div className="a-photo absolute inset-0 -rotate-6 overflow-hidden rounded-[2rem] border border-mustard/30 bg-gradient-to-br from-forest to-sage shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
              <div className="absolute inset-x-5 bottom-0 top-8">
                <Image src="/pooja.png" alt="Pooja M R" fill sizes="(min-width: 768px) 24rem, 20rem" className="object-contain object-bottom" />
              </div>
            </div>
            <div className="a-badge absolute -bottom-5 left-0 right-0 z-20 mx-auto flex w-fit items-center gap-2.5 whitespace-nowrap rounded-full border border-mint/30 bg-pine/85 px-4 py-2 text-sm font-semibold backdrop-blur">
              <span className="relative inline-flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#7ee08f] opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#7ee08f]" />
              </span>
              Open to opportunities
            </div>
          </div>

          {/* story in three steps, joined by a line */}
          <div>
            <p className="a-label text-sm font-semibold uppercase tracking-[0.25em] text-mustard">My story in three steps</p>
            <ol className="relative mt-8 space-y-9">
              <span aria-hidden className="a-line absolute bottom-0 left-5 top-5 w-px bg-gradient-to-b from-mustard via-mustard/50 to-transparent" />
              {STEPS.map((s) => (
                <li key={s.title} className="a-step relative flex gap-5">
                  <span className="a-node relative z-10 grid size-10 shrink-0 place-items-center rounded-full border-2 border-mustard bg-pine text-mustard">
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {s.icon}
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-1 max-w-md text-base leading-relaxed text-cream/75 md:text-lg">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href={EMAIL}
              onClick={talk}
              className="a-btn mt-10 inline-flex items-center rounded-full bg-mustard px-8 py-3.5 text-sm font-bold text-pine transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(229,184,92,0.8)]"
            >
              Let’s Talk
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
