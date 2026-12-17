import { useEffect, useRef, useState } from "react";
import { sitePath } from "./site-path";
import "./showcase.css";
const scenes = [
  {
    title: "Website design",
    assets: ["glass", "muskoka-blackout-tinting", "sat"],
    label: "Client websites",
    copy: "Explore Caliber Glass & Showers, Muskoka Blackout Tinting and Satellite Specialists.",
  },
  {
    title: "Ad creative",
    assets: ["concept1", "agency", "concept2"],
    label: "Campaign concepts",
    copy: "Three different hooks for cottage rentals, local businesses and landscaping.",
  },
  {
    title: "Short-form video",
    assets: ["07", "03", "11"],
    label: "MDB reels · AI footage",
    copy: "A cottage rental story in motion. Open Reels below for the full videos with sound.",
  },
];
const path = sitePath("/mdb-work/");
export function Showcase({ browse }: { browse: (id: number) => void }) {
  const [index, set] = useState(0),
    [visible, see] = useState(false),
    [playing, play] = useState(false);
  const root = useRef<HTMLDivElement>(null),
    film = useRef<HTMLVideoElement>(null),
    start = useRef([0, 0]);
  const scene = scenes[index]!;
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => play(!media.matches);
    sync();
    media.addEventListener("change", sync);
    const obs = new IntersectionObserver(
      ([entry]) => see(!!entry?.isIntersecting && entry.intersectionRatio >= 0.3),
      { threshold: [0, 0.3] },
    );
    obs.observe(root.current!);
    return () => {
      obs.disconnect();
      media.removeEventListener("change", sync);
    };
  }, []);
  const active = playing && visible;
  useEffect(() => {
    const v = film.current;
    if (!active) {
      v?.pause();
      return;
    }
    if (v) void v.play().catch(() => {});
    const t = setTimeout(() => set((x) => (x + 1) % 3), 7000);
    return () => clearTimeout(t);
  }, [active, index]);
  function select(i: number) {
    play(false);
    set((i + 3) % 3);
  }
  return (
    <div
      className={"studioDeck mode" + index}
      ref={root}
      role="region"
      aria-label="Creative showcase"
      aria-roledescription="carousel"
      data-run={active}
    >
      <div
        className="stage"
        onTouchStart={(e) => {
          const t = e.touches[0]!;
          start.current = [t.clientX, t.clientY];
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0]!;
          const dx = t.clientX - start.current[0]!;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(t.clientY - start.current[1]!) * 1.5)
            select(index + (dx < 0 ? 1 : -1));
        }}
      >
        <div key={index} className="layers" data-visible={visible} aria-hidden="true">
          {scene.assets.map((asset, i) => (
            <div className={"plate pos" + i} key={asset}>
              {index === 2 && i === 1 ? (
                <video
                  muted
                  playsInline
                  loop
                  preload="none"
                  ref={film}
                  poster={path + asset + ".webp"}
                  src={path + asset + ".mp4"}
                />
              ) : (
                <img draggable={false} loading="lazy" src={path + asset + ".webp"} alt="" />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="deckBar">
        <button
          type="button"
          aria-label={playing ? "Pause showcase" : "Play showcase"}
          onClick={() => play(!playing)}
        >
          {playing ? "Ⅱ" : "▶"}
        </button>
        <div className="deckTrack">
          {scenes.map((s, i) => (
            <button
              type="button"
              key={s.title}
              aria-label={s.title}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <span>{["Web", "Ads", "Reels"][i]}</span>
              <i key={index} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Previous scene" onClick={() => select(index - 1)}>
          ←
        </button>
        <button type="button" aria-label="Next scene" onClick={() => select(index + 1)}>
          →
        </button>
      </div>
      <div className="deckText" aria-live={playing ? "off" : "polite"}>
        <div key={index}>
          <small>
            0{index + 1} / 03 · {scene.label}
          </small>
          <h3>{scene.title}</h3>
          <p>{scene.copy}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            play(false);
            browse(index);
          }}
        >
          View {["websites", "ads", "reels"][index]} ↓
        </button>
      </div>
    </div>
  );
}
