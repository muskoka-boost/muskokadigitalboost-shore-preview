import { useEffect, useRef, useState } from "react";
import { sitePath } from "./site-path";
import "./search-story.css";

const steps = [
  [
    "Search",
    "What does the guest need?",
    "A family of six wants a Muskoka cottage with a private dock. A page titled “Home” gives them little reason to click.",
  ],
  [
    "Improve",
    "Make the page specific.",
    "We rewrite the page title and add the location, sleeping capacity and dock details to the page itself.",
  ],
  [
    "Discover",
    "Show why it fits.",
    "In this example, the cottage moves up. The search preview now answers the guest’s biggest questions before they click.",
  ],
  [
    "Inquire",
    "Make the next step easy.",
    "The guest lands on a page that matches their search, checks the details and asks about dates.",
  ],
] as const;
const query = "Muskoka cottage with private dock";
export function SearchStory() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0),
    [playing, setPlaying] = useState(false),
    [visible, setVisible] = useState(false),
    [typed, type] = useState(query.length);
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!pref.matches);
    sync();
    pref.addEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([e]) => setVisible(!!e && e.intersectionRatio >= 0.42),
      { threshold: [0, 0.42] },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      pref.removeEventListener("change", sync);
    };
  }, []);
  const run = playing && visible;
  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => {
      if (step < 3) setStep(step + 1);
      else setPlaying(false);
    }, 6200);
    return () => clearTimeout(t);
  }, [step, run]);
  useEffect(() => {
    if (step !== 0 || !run || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      type(query.length);
      return;
    }
    let n = 0;
    type(0);
    const t = setInterval(() => {
      type(++n);
      if (n >= query.length) clearInterval(t);
    }, 44);
    return () => clearInterval(t);
  }, [step, run]);
  const [, , copy] = steps[step]!;
  return (
    <section id="seo-demo" ref={root} aria-labelledby="search-heading" data-running={run}>
      <small>Local SEO · Interactive demo</small>
      <h3 id="search-heading">From a search to a cottage inquiry.</h3>
      <div className="searchStory">
        <div className="searchStage" aria-hidden="true">
          <div className="searchWindow">
            {step === 3 ? (
              <div className="searchVisit">
                <img loading="lazy" src={sitePath("/assets/world/scene-01-poster.webp")} alt="" />
                <strong>Northpine Cottage</strong>
                <span>Muskoka · Sleeps 6 · Private dock</span>
                <div>Check availability ↗</div>
                <blockquote>“Is the cottage available July 12–19 for six guests?”</blockquote>
              </div>
            ) : (
              <>
                <div className="searchQuery">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="10" cy="10" r="7" />
                    <path d="M15 15L22 22" />
                  </svg>
                  <span>{query.slice(0, step === 0 ? typed : query.length)}</span>
                </div>
                <div className={"searchList " + (step === 2 ? "risen" : "")}>
                  <div>
                    <span>Lakeview Escapes</span>
                    <strong>Waterfront cottages in Ontario</strong>
                  </div>
                  <div>
                    <span>Pine Bay Stays</span>
                    <strong>Explore Muskoka rentals</strong>
                  </div>
                  <div className="northpine">
                    <span>Northpine Cottage</span>
                    <strong key={step === 0 ? "old" : "new"}>
                      {step === 0 ? "Home" : "Muskoka cottage with private dock"}
                    </strong>
                    <span>
                      {step === 0
                        ? "Welcome to our website."
                        : "Sleeps 6 · Three bedrooms · Lakefront"}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        <div className="searchDetail">
          <div className="searchSteps" aria-label="Choose a step">
            {steps.map(([label], i) => (
              <button
                type="button"
                key={label}
                aria-pressed={step === i}
                onClick={() => {
                  setPlaying(false);
                  setStep(i);
                }}
              >
                {label}
                <i key={step} />
              </button>
            ))}
          </div>
          <div className="searchCopy" key={step}>
            <small>0{step + 1} / 04</small>
            <h4>{steps[step]![1]}</h4>
            <p>{copy}</p>
          </div>
          <div className="searchControls">
            <button
              type="button"
              onClick={() => {
                if (!playing && step === 3) setStep(0);
                setPlaying(!playing);
              }}
            >
              {playing ? "Ⅱ  Pause" : step === 3 ? "↻  Replay" : "▶  Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setStep((step + 1) % 4);
                setPlaying(false);
              }}
            >
              {step === 3 ? "Start over" : "Next step →"}
            </button>
          </div>
        </div>
      </div>
      <p className="searchDisclaimer">
        Illustrative search results for a fictional cottage. Rankings and inquiries aren’t
        guaranteed. The animation doesn’t represent an SEO timeline.
      </p>
    </section>
  );
}
