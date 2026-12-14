"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// soft drifting light orbs and a cursor spotlight, blended over the page
export default function Backdrop() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".orb").forEach((el, i) => {
        gsap.to(el, {
          x: (i % 2 ? -1 : 1) * (80 + i * 30),
          y: (i % 2 ? 1 : -1) * (60 + i * 25),
          duration: 14 + i * 4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });
      gsap.set(".spot", { opacity: 0.7, x: -700, y: -700 });
      const sx = gsap.quickTo(".spot", "x", { duration: 0.6, ease: "power3.out" });
      const sy = gsap.quickTo(".spot", "y", { duration: 0.6, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        sx(e.clientX - 300);
        sy(e.clientY - 300);
      };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
  }, { scope: root });

  return (
    <div ref={root} aria-hidden className="pointer-events-none fixed inset-0 z-[25] overflow-hidden mix-blend-screen">
      <div className="orb absolute -left-40 top-[10%] size-[32rem] rounded-full bg-sage/30 blur-[110px]" />
      <div className="orb absolute -right-32 bottom-[5%] size-[28rem] rounded-full bg-mint/20 blur-[110px]" />
      <div className="orb absolute left-[40%] top-[55%] size-[24rem] rounded-full bg-mustard/10 blur-[110px]" />
      <div
        className="spot absolute left-0 top-0 size-[600px] rounded-full opacity-0"
        style={{ background: "radial-gradient(circle, rgba(201,221,180,0.16), transparent 65%)" }}
      />
    </div>
  );
}
