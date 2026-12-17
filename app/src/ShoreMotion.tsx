import { useEffect, useRef, useState } from "react";
import "./shore-motion.css";

export function LakeMotion() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("#main-content .scroll-scrub");
    const stage = hero?.querySelector<HTMLElement>(".scroll-scrub__stage");
    if (!stage || !hero) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const surface = document.createElement("div");
    surface.className = "waterSurface";
    surface.setAttribute("aria-hidden", "true");
    stage.append(surface);
    let last = -1000;
    function ripple(x: number, y: number) {
      if (reduced.matches || surface.childElementCount >= 5) return;
      const drop = document.createElement("span");
      drop.style.left = x + "px";
      drop.style.top = y + "px";
      surface.append(drop);
      for (let n = 0; n < 3; n++) {
        const wave = document.createElement("i");
        drop.append(wave);
        const animation = wave.animate(
          [
            { transform: "scale(.03)", opacity: 0 },
            { opacity: 0.68, offset: 0.15 },
            { transform: "scale(1)", opacity: 0 },
          ],
          { duration: 1700, delay: n * 190, easing: "cubic-bezier(.25,.6,.4,1)", fill: "both" },
        );
        if (n === 2) animation.onfinish = () => drop.remove();
      }
    }
    const act = (e: PointerEvent) => {
      if (reduced.matches || (e.target instanceof Element && e.target.closest("a,button"))) return;
      if (e.type === "pointermove" && (e.pointerType !== "mouse" || performance.now() - last < 480))
        return;
      const b = stage.getBoundingClientRect();
      if (e.type === "pointermove" && e.clientY - b.top < b.height * 0.55) return;
      last = performance.now();
      ripple(e.clientX - b.left, e.clientY - b.top);
    };
    const start = setTimeout(() => {
      const b = stage.getBoundingClientRect();
      if (b.top >= -10 && window.scrollY < 80)
        ripple(b.width * 0.78, b.height * (b.width < 750 ? 0.32 : 0.74));
    }, 950);
    hero.addEventListener("pointermove", act);
    hero.addEventListener("pointerdown", act);
    return () => {
      clearTimeout(start);
      hero.removeEventListener("pointermove", act);
      hero.removeEventListener("pointerdown", act);
      surface.remove();
    };
  }, []);
  return null;
}

const phases = [
  [
    "Inquiry",
    "New website inquiry",
    "“Is Northpine free July 12–19 for six guests?”",
    "The website captures the dates, party size and contact details.",
  ],
  [
    "Reply",
    "Follow-up sent",
    "“Thanks, Maya. We’ll check those dates and get back to you.”",
    "An automatic reply sets expectations while the host reviews the request.",
  ],
  [
    "Review",
    "Host approved the dates",
    "July 12–19  ·  6 guests  ·  7 nights",
    "The host checks the calendar and sends a booking link.",
  ],
  [
    "Booked",
    "Stay confirmed",
    "Northpine Cottage  ·  July 12–19",
    "Maya completes the booking. The host and guest receive confirmation.",
  ],
] as const;
export function BookingFlow() {
  const [step, set] = useState(0),
    [play, toggle] = useState(false),
    [visible, show] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => toggle(!media.matches);
    sync();
    media.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => show(!!entry && entry.intersectionRatio >= 0.38),
      { threshold: [0, 0.38] },
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
    };
  }, []);
  const running = play && visible;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      if (step === 3) toggle(false);
      else set(step + 1);
    }, 5200);
    return () => clearTimeout(id);
  }, [running, step]);
  const current = phases[step]!;
  return (
    <section id="booking-flow" aria-labelledby="flow-title">
      <small>Lead automation · Interactive demo</small>
      <h3 id="flow-title">What happens after “Send”?</h3>
      <div ref={ref} className="flowStage" data-running={running}>
        <div className="mapLines" aria-hidden="true">
          <svg viewBox="0 0 900 430" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 26 }, (_, i) => (
              <path
                key={i}
                d="M -145 320 C 70 50 190 480 410 201 S 780 315 1040 6"
                transform={`translate(0 ${i * 15 - 170})`}
              />
            ))}
          </svg>
        </div>
        <div className="flowRail">
          <div className="flowLine">
            <i style={{ width: `${(step * 100) / 3}%` }} />
          </div>
          {phases.map(([name], i) => (
            <button
              type="button"
              key={name}
              aria-pressed={step === i}
              onClick={() => {
                toggle(false);
                set(i);
              }}
            >
              <span className={i <= step ? "lit" : ""}>{i < step ? "✓" : `0${i + 1}`}</span>
              {name}
            </button>
          ))}
        </div>
        <div className="flowCard" key={step} aria-live={play ? "off" : "polite"}>
          <small>Northpine Cottage · Example</small>
          <strong>{current[1]}</strong>
          <div>{current[2]}</div>
          <p>{current[3]}</p>
        </div>
        <div className="flowButtons">
          <button
            type="button"
            onClick={() => {
              if (!play && step === 3) set(0);
              toggle(!play);
            }}
          >
            {play ? "Ⅱ  Pause" : step === 3 ? "↻  Replay" : "▶  Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              toggle(false);
              set((step + 1) % 4);
            }}
          >
            {step === 3 ? "Start over" : "Next step →"}
          </button>
        </div>
      </div>
    </section>
  );
}
