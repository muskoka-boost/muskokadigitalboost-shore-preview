import { useEffect, useRef } from "react";
import "./portfolio-motion.css";
export function usePortfolioMotion(category: number) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const gallery = ref.current;
    if (!gallery || !("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const cards = Array.from(gallery.querySelectorAll<HTMLElement>("article"));
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.08) continue;
          const card = entry.target as HTMLElement;
          observer.unobserve(card);
          if (!motion.matches || card.matches(":focus-within")) continue;
          card.style.setProperty("--delay", `${order++ * 105}ms`);
          card.classList.add("unfold");
        }
      },
      { threshold: [0, 0.08] },
    );
    const cleanups = cards.map((card) => {
      observer.observe(card);
      const frame = card.querySelector<HTMLAnchorElement>(":scope > a:first-child");
      if (!frame) return;
      let tick = 0;
      const reset = () => {
        cancelAnimationFrame(tick);
        frame.style.removeProperty("--pitch");
        frame.style.removeProperty("--yaw");
        frame.style.removeProperty("--shine");
      };
      const tilt = (e: PointerEvent) => {
        if (!motion.matches || e.pointerType !== "mouse") return;
        cancelAnimationFrame(tick);
        tick = requestAnimationFrame(() => {
          const box = frame.getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width,
            y = (e.clientY - box.top) / box.height;
          frame.style.setProperty("--pitch", `${(0.5 - y) * 5}deg`);
          frame.style.setProperty("--yaw", `${(x - 0.5) * 7}deg`);
          frame.style.setProperty("--shine", `${x * 100}% ${y * 100}%`);
        });
      };
      frame.addEventListener("pointermove", tilt);
      frame.addEventListener("pointerleave", reset);
      return () => {
        reset();
        frame.removeEventListener("pointermove", tilt);
        frame.removeEventListener("pointerleave", reset);
      };
    });
    return () => {
      observer.disconnect();
      cleanups.forEach((fn) => fn?.());
      cards.forEach((card) => card.classList.remove("unfold"));
    };
  }, [category]);
  return ref;
}
