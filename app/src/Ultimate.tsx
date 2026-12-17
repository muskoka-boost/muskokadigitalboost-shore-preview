import { useState, useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { sitePath, pagePath } from "./site-path";
import { pages } from "./directory";
import { studies } from "./cases";
import "./ultimate.css";
const asset = (name: string) => sitePath("/mdb-work/" + name + ".webp");
const css = (v: Record<string, string | number>) => v as CSSProperties;
function track(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--turn", `${((e.clientX - r.left) / r.width - 0.5) * 24}deg`);
  e.currentTarget.style.setProperty("--lean", `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
}
export function Universe({ items }: { items: string[][] }) {
  const [active, set] = useState(0),
    [tunnel, mode] = useState(false);
  const start = useRef([0, 0]);
  const current = items[active]!;
  const change = (n: number) => set((n + 5) % 5);
  return (
    <section className="u showroom" id="showroom" aria-label="Client project explorer">
      <div className="ubtn">
        <button aria-pressed={!tunnel} onClick={() => mode(false)}>
          3D gallery
        </button>
        <button aria-pressed={tunnel} onClick={() => mode(true)}>
          Project tunnel
        </button>
      </div>
      <div
        className={"orbit " + (tunnel ? "tunnel" : "")}
        onPointerMove={track}
        onTouchStart={(e) => {
          const t = e.touches[0]!;
          start.current = [t.clientX, t.clientY];
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0]!,
            x = t.clientX - start.current[0]!;
          if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(t.clientY - start.current[1]!))
            change(active + (x < 0 ? 1 : -1));
        }}
      >
        <div className="rings" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <i key={n} style={css({ "--n": n })} />
          ))}
        </div>
        {items.map(([id, name], i) => {
          const d = ((i - active + 7) % 5) - 2;
          return (
            <button
              key={id}
              aria-label={name}
              aria-pressed={!d}
              onClick={() => {
                if (!d) mode(!tunnel);
                else set(i);
              }}
              style={css({ "--d": d, "--a": Math.abs(d), zIndex: 5 - Math.abs(d) })}
            >
              <img loading="lazy" src={asset(id!)} draggable={false} alt="" />
            </button>
          );
        })}
      </div>
      <div className="uCaption">
        <button aria-label="Previous project" onClick={() => change(active - 1)}>
          ←
        </button>
        <div aria-live="polite">
          <small>0{active + 1} / 05</small>
          <h3 key={active}>{current[1]}</h3>
          <a href={pagePath("/case-studies/" + studies[active]!.slug)}>Read case study ↗</a>
        </div>
        <button aria-label="Next project" onClick={() => change(active + 1)}>
          →
        </button>
      </div>
      {tunnel && (
        <input
          className="tunnelRange"
          type="range"
          aria-label="Travel through portfolio"
          min="0"
          max="4"
          value={active}
          onChange={(e) => set(+e.target.value)}
        />
      )}
    </section>
  );
}

export function DeviceLab() {
  const [device, set] = useState(0),
    [open, explode] = useState(false);
  return (
    <section id="device-lab" className="u lab">
      <small>Web design · Interactive concept</small>
      <h3>Look inside a website.</h3>
      <div className={"bench size" + device + (open ? " open" : "")}>
        <div className="device">
          <div className="screen">
            <img loading="lazy" src={sitePath("/assets/world/scene-01-poster.webp")} alt="" />
            <div className="miniNav">
              Northpine <span>{device === 2 ? "☰" : "The cottage　 Gallery"}</span>
            </div>
            <strong>
              Room to
              <br />
              slow down.
            </strong>
            <b>Check dates ↗</b>
          </div>
        </div>
      </div>
      <div className="ubtn">
        {["Laptop", "Tablet", "Phone"].map((s, i) => (
          <button
            key={s}
            aria-pressed={device === i}
            onClick={() => {
              set(i);
              explode(false);
            }}
          >
            {s}
          </button>
        ))}
        <button aria-pressed={open} onClick={() => explode(!open)}>
          {open ? "Reassemble" : "Explode layers"}
        </button>
      </div>
      <p>
        {open
          ? "Photography sets the scene. Navigation, a headline and a booking button each have a job. Reassemble them to see how they work together."
          : "Switch screens to see how the same cottage site adapts, or pull its layers apart."}
      </p>
    </section>
  );
}

const channels = [
  ["Local SEO", "A homeowner searches for a local installer.", "Service page"],
  ["Google Ads", "A homeowner clicks an ad for a shower installation.", "Estimate page"],
  ["Social media", "A homeowner saves a video of a finished bathroom.", "Project gallery"],
];
export function Engine() {
  const [channel, set] = useState(0);
  return (
    <section id="marketing-engine" className="u engine">
      <small>Marketing systems · Example</small>
      <h3>Trace a customer’s path.</h3>
      <div className="ubtn">
        {channels.map(([name], i) => (
          <button key={name} aria-pressed={i === channel} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{channels[channel]![1]}</p>
      <ol key={channel}>
        {[channels[channel]![2], "Quote request", "Follow-up", "Site visit"].map((name, i) => (
          <li key={name} style={css({ "--n": i })}>
            <span>0{i + 1}</span>
            {name}
          </li>
        ))}
      </ol>
      <a href="#booking-flow">Explore follow-up automation ↑</a>
    </section>
  );
}

const points = [
  [63, 66],
  [73, 32],
  [69, 48],
  [85, 11],
  [49, 89],
  [34, 59],
  [12, 81],
  [51, 25],
];
const towns = pages.filter((p) => p.g === 2).slice(0, 8);
export function AreaMap() {
  const [town, set] = useState(0);
  const t = towns[town]!;
  return (
    <section className="u area" id="service-map">
      <small>Service areas · Schematic map</small>
      <h3>Explore our region.</h3>
      <div className="mapGrid">
        <div className="relief">
          <div className="terrain">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path
                fill="#2c5449"
                d="M0 0H100V100H0V88L21 77 28 67 40 62 36 49 48 36 42 27 52 16 56 0Z"
              />
              <path
                fill="#102c32"
                d="M62 70L79 78 72 91 55 94 60 82ZM50 30L63 27 66 38 61 43 56 33Z"
              />
              {points.map(([x, y], i) => (
                <path
                  key={i}
                  className={town === i ? "road chosen" : "road"}
                  d={`M63 66 Q ${x} 66 ${x} ${y}`}
                />
              ))}
            </svg>
            {towns.map((p, i) => (
              <button
                key={p.slug}
                aria-pressed={i === town}
                aria-label={p.title}
                style={{ left: points[i]![0] + "%", top: points[i]![1] + "%" }}
                onClick={() => set(i)}
              >
                <span>{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="cityList">
            {towns.map((p, i) => (
              <button key={p.slug} aria-pressed={town === i} onClick={() => set(i)}>
                {i + 1}. {p.title}
              </button>
            ))}
          </div>
          <div className="townInfo" key={town}>
            <p>{t.intro}</p>
            <a href={pagePath("/" + t.slug)}>Marketing in {t.title} ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

const cad = (v: number) =>
  new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(v);
const inputs: [string, number, number, number, number][] = [
  ["Monthly visits", 100, 5000, 100, 1000],
  ["Inquiry rate", 0.5, 10, 0.5, 3],
  ["Close rate", 5, 80, 5, 20],
  ["Revenue per sale", 100, 10000, 100, 2000],
  ["Gross margin", 5, 100, 5, 45],
  ["Monthly marketing cost", 250, 10000, 50, 2750],
];
export function Calculator() {
  const [v, set] = useState(inputs.map((a) => a[4]));
  const leads = (v[0]! * v[1]!) / 100,
    sales = (leads * v[2]!) / 100,
    profit = (sales * v[3]! * v[4]!) / 100,
    cost = v[5]!,
    roi = (profit - cost) / cost;
  return (
    <section className="u returnCalc" id="roi">
      <small>Monthly scenario · CAD</small>
      <h3>What would break-even take?</h3>
      <div className="calcGrid">
        <div>
          {inputs.map(([name, min, max, step], i) => (
            <label key={name}>
              {name}
              <b>{i === 3 || i === 5 ? cad(v[i]!) : v[i] + (i ? "%" : "")}</b>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={v[i]}
                onChange={(e) => set(v.map((a, k) => (i === k ? Number(e.target.value) : a)))}
              />
            </label>
          ))}
        </div>
        <div className="calcResult" aria-live="polite">
          <small>Illustrative marketing ROI</small>
          <strong>{Math.round(roi * 100)}%</strong>
          <div>
            {+leads.toFixed(1)} inquiries · {+sales.toFixed(1)} expected sales
          </div>
          <label>Gross profit {cad(profit)}</label>
          <i style={{ width: (100 * profit) / Math.max(cost, profit) + "%" }} />
          <label>Marketing {cad(cost)}</label>
          <i style={{ width: (100 * cost) / Math.max(cost, profit) + "%" }} />
          <p>
            {cad(profit - cost)} after marketing. Break-even:{" "}
            {Math.ceil(cost / ((v[3]! * v[4]!) / 100))} sales.
          </p>
        </div>
      </div>
      <p>
        Example, not a forecast. ROI = (gross profit from attributed sales − marketing cost) ÷
        marketing cost. Include fees and ad spend. Excludes overhead and taxes.
      </p>
    </section>
  );
}

export function Silver() {
  return (
    <div className="silver" onPointerMove={track} aria-hidden="true">
      <div>
        {[...Array(9)].map((_, i) => (
          <i
            key={i}
            style={css({
              "--n": i,
              maskImage: `url(${asset("logo")})`,
              WebkitMaskImage: `url(${asset("logo")})`,
            })}
          />
        ))}
      </div>
    </div>
  );
}
export function Daylight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(
        1,
        Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)),
      );
      ref.current?.style.setProperty("--sun", `${p * 100}%`);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="daylight" aria-hidden="true" ref={ref} />;
}
