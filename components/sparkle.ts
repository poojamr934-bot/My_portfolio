import gsap from "gsap";

export const SPARK_PATH = "M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z";
export const SPARK_COLORS = ["#c9ddb4"];

// one-off burst of sparkles; `at` picks each sparkle's starting point (viewport pixels)
export function sparkBurst(count: number, at: () => [number, number], drift = 90) {
  for (let i = 0; i < count; i++) {
    const [x, y] = at();
    const size = 6 + Math.random() * 8;
    const color = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="${SPARK_PATH}" fill="${color}"/></svg>`;
    el.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;pointer-events:none;z-index:35;filter:drop-shadow(0 0 5px ${color})`;
    document.body.appendChild(el);
    const a = Math.random() * Math.PI * 2;
    const d = drift * (0.4 + Math.random() * 0.8);
    const dur = 0.9 + Math.random() * 0.8;
    gsap.fromTo(el, { scale: 0, rotate: 0 }, { x: Math.cos(a) * d, y: Math.sin(a) * d - 20, scale: 1, rotate: (Math.random() - 0.5) * 180, duration: dur, ease: "power2.out" });
    gsap.to(el, { opacity: 0, duration: dur * 0.5, delay: dur * 0.5, ease: "power1.in", onComplete: () => el.remove() });
  }
}
