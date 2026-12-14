"use client";
import Image from "next/image";
import type { MouseEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const TAGLINE = "Computer Science Graduate | Developer | Creative Thinker";
const INTRO =
  "I’m Pooja M. R., a passionate Computer Science graduate interested in software development, technology, and creative design. I enjoy building practical digital solutions, exploring new technologies, and transforming ideas into meaningful projects.";
// words shown in gold
const KEYS = /(software development|technology|creative design|digital solutions)/i;
const highlight = (text: string) =>
  text.split(KEYS).map((part, i) =>
    i % 2 ? <span key={i} className="font-semibold text-mustard">{part}</span> : part,
  );

// put your CV in the public folder with this name (public/resume.pdf)
const RESUME = "/resume.pdf";
const EMAIL = "mailto:poojamr934@gmail.com";

const feather = "radial-gradient(ellipse 90% 95% at 50% 80%, #000 65%, transparent 100%)";
const circle =
  "grid size-10 place-items-center rounded-full border border-cream/40 text-xs font-bold transition hover:border-mustard hover:text-mustard";
const btn =
  "inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold transition-[translate,box-shadow,background-color] duration-300 hover:-translate-y-0.5 sm:w-auto";
const icon = { className: "size-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export default function Hero() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".h-arch", { opacity: 0 }, { opacity: 1, duration: 0.8 })
        .fromTo(".h-photo", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.1)
        .fromTo(".h-name", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0.7)
        .fromTo(".h-txt", { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, stagger: 0.2 }, 0.8)
        .fromTo(".h-btn", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15 }, 1.4)
        .fromTo(".h-strip", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.2);
    });
  });

  // scroll to the contact section if there is one, otherwise open an email
  const connect = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("contact");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="top" className="glow relative flex min-h-screen flex-col overflow-hidden pt-24">
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-10 px-6 md:grid-cols-[2fr_3fr] md:gap-20 md:px-16 lg:gap-28">
        <div className="group relative mx-auto w-full max-w-sm self-end transition duration-500 hover:-translate-y-1 md:max-w-md">
          {/* soft glow, then a feathered frosted-glass arch with a gold edge */}
          <div aria-hidden className="h-arch absolute -inset-x-24 -top-[12%] bottom-0 rounded-full bg-mint/20 blur-3xl" />
          <div
            aria-hidden
            className="h-arch absolute -inset-x-10 -top-[6%] bottom-0 rounded-t-[16rem] border border-mustard/30 bg-gradient-to-b from-mint/35 via-mint/15 to-mint/5 shadow-[0_0_70px_rgba(229,184,92,0.18)] backdrop-blur-sm"
            style={{ maskImage: feather, WebkitMaskImage: feather }}
          />
          <Image
            src="/pooja.png"
            alt="Pooja M R smiling"
            width={801}
            height={1100}
            priority
            className="h-photo relative z-10 w-full object-contain object-bottom"
          />
        </div>

        <div className="self-center pb-8 text-center md:pb-16 md:pl-6 md:text-left lg:pl-10">
          <p className="h-txt text-sm font-semibold uppercase tracking-[0.25em] text-mustard">Hello, I’m</p>
          <h1 className="h-name mt-2 text-[clamp(2.75rem,6.5vw,6rem)] font-extrabold leading-[1] tracking-tight text-white [text-shadow:0_0_50px_#c9ddb466]">
            Pooja M R
          </h1>
          <p className="h-txt mt-4 text-base font-medium text-cream/90 md:text-lg">{TAGLINE}</p>
          <p className="h-txt mx-auto mt-6 max-w-xl text-base leading-[1.8] text-cream/75 md:mx-0 md:text-lg">
            {highlight(INTRO)}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row md:justify-start sm:justify-center">
            <a
              href={RESUME}
              download="Pooja_M_R_Resume.pdf"
              className={`h-btn ${btn} bg-mustard text-pine hover:shadow-[0_12px_30px_-10px_rgba(229,184,92,0.8)]`}
            >
              <svg {...icon}><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>
              Download Resume
            </a>
            <a
              href={EMAIL}
              onClick={connect}
              className={`h-btn ${btn} border border-mustard/70 text-white hover:bg-mustard/10 hover:shadow-[0_12px_30px_-12px_rgba(229,184,92,0.6)]`}
            >
              <svg {...icon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              Let’s Connect
            </a>
          </div>
        </div>
      </div>

      <div className="h-strip relative z-10 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-16">
          <a href="#about" aria-label="Scroll down" className="text-2xl text-cream/80 transition hover:text-mustard">↓</a>
          <p className="hidden max-w-[16rem] text-sm text-cream/70 md:block">Computer Science Engineering graduate</p>
          <p className="hidden max-w-[16rem] text-sm text-cream/70 md:block">Based in Bengaluru, India</p>
          <div className="flex gap-3">
            <a href="https://github.com/poojamr934-bot" target="_blank" rel="noreferrer" aria-label="GitHub" className={circle}>GH</a>
            <a href="https://linkedin.com/in/pooja-934mr" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={circle}>in</a>
          </div>
        </div>
      </div>
    </section>
  );
}
