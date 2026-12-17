import { useState, type PointerEvent, type CSSProperties } from "react";
import { sitePath } from "./site-path";
import "./transformation.css";

const photo = sitePath("/assets/world/scene-01-poster.webp");
export function Transformation() {
  const [split, setSplit] = useState(44);
  function rebuild() {
    const frame = document.querySelector<HTMLElement>("#transformation .compareFrame");
    const before = frame?.querySelector<HTMLElement>(".coveBefore");
    setSplit(0);
    if (!frame || !before || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    frame.querySelectorAll(".pieceClone").forEach((el) => el.remove());
    for (let i = 0; i < 24; i++) {
      const x = i % 6,
        y = Math.floor(i / 6),
        piece = before.cloneNode(true) as HTMLElement;
      piece.classList.add("pieceClone");
      piece.style.clipPath = `inset(${y * 25}% ${((5 - x) * 100) / 6}% ${(3 - y) * 25}% ${(x * 100) / 6}%)`;
      piece.style.transformOrigin = `${((x + 0.5) * 100) / 6}% ${(y + 0.5) * 25}%`;
      piece.style.zIndex = "3";
      frame.append(piece);
      const a = piece.animate(
        [
          { transform: "none", opacity: 1 },
          {
            transform: `perspective(800px) translate(${(x - 2.5) * 10}%,${(y - 1.5) * 18}%) rotateY(${x % 2 ? 80 : -80}deg) scale(.35)`,
            opacity: 0,
          },
        ],
        { duration: 900, delay: 350 + x * 95 + y * 65, fill: "both", easing: "ease-in" },
      );
      a.onfinish = () => piece.remove();
    }
    frame.querySelectorAll(".covePitch > *, .miniNav").forEach((el, i) =>
      el.animate(
        [
          { translate: "0 30px", opacity: 0.25 },
          { translate: "0 0", opacity: 1 },
        ],
        { duration: 650, delay: 1100 + i * 120, fill: "backwards" },
      ),
    );
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    setSplit(Math.max(0, Math.min(100, Math.round(((e.clientX - box.left) * 100) / box.width))));
  }
  return (
    <section id="transformation" aria-labelledby="transform-title">
      <div className="compareIntro">
        <div>
          <small>Concept redesign · Muskoka cottage rental</small>
          <h3 id="transform-title">Same cottage. A clearer way to book.</h3>
        </div>
        <p id="compare-guide">
          Drag the divider or use the arrow keys to compare the designs. This is an illustrative
          example, not a past client site.
        </p>
      </div>
      <div
        className="compareFrame"
        role="slider"
        tabIndex={0}
        aria-label="Website comparison, percentage of original design visible"
        aria-describedby="compare-guide"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={split}
        aria-valuetext={`${split}% before, ${100 - split}% after`}
        style={{ "--split": `${split}%` } as CSSProperties}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.focus({ preventScroll: true });
          move(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e);
        }}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 2;
          const values: Record<string, number> = {
            ArrowLeft: split - step,
            ArrowDown: split - step,
            ArrowRight: split + step,
            ArrowUp: split + step,
            Home: 0,
            End: 100,
            PageUp: split + 10,
            PageDown: split - 10,
          };
          const next = values[e.key];
          if (next !== undefined) {
            e.preventDefault();
            setSplit(Math.max(0, Math.min(next, 100)));
          }
        }}
      >
        <div aria-hidden="true" className="coveAfter">
          <img loading="lazy" draggable={false} alt="" src={photo} />
          <div className="coveNav">
            <b>Northpine</b>
            <span>The cottage　 Gallery　 Location</span>
            <em>Book a stay ↗</em>
          </div>
          <div className="covePitch">
            <small>Muskoka, Ontario</small>
            <strong>
              Your own stretch
              <br />
              of shoreline.
            </strong>
            <span>3 bedrooms　 /　 Sleeps 6　 /　 Private dock</span>
            <b>Check availability　 ↗</b>
          </div>
        </div>
        <div aria-hidden="true" className="coveBefore">
          <div>Northpine Cottage Rentals</div>
          <span>Home　 Photos　 Rates　 Contact</span>
          <section>
            <img loading="lazy" draggable={false} src={photo} alt="" />
            <strong>Welcome to our website!</strong>
            <span>
              Our family cottage in Muskoka, Ontario has three bedrooms and sleeps up to six guests.
              Enjoy swimming and fishing from the private dock.
            </span>
            <u>Contact us for rates and dates</u>
          </section>
        </div>
        <div className="compareLine" aria-hidden="true">
          <span>‹　›</span>
        </div>
      </div>
      <div className="compareButtons">
        {[
          ["Before", 100],
          ["Compare", 50],
          ["After", 0],
        ].map(([label, value]) => (
          <button
            type="button"
            key={label}
            aria-pressed={label === "Compare" ? split > 0 && split < 100 : split === value}
            onClick={() => setSplit(Number(value))}
          >
            {label}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="rebuild"
        style={{ display: "block", margin: "auto" }}
        onClick={rebuild}
      >
        Play redesign ↗
      </button>
      <p className="compareNote">
        The redesign puts the lake view, guest capacity and availability button on the first screen,
        so visitors can check dates without emailing first.
      </p>
    </section>
  );
}
