import { pagePath, sitePath } from "../site-path";
import { createFileRoute } from "@tanstack/react-router";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme, book } from "../scroll-scrub-scenes";
import { useEffect, useState } from "react";
import { Tools } from "../tools";
import { pages, groups } from "../directory";

import "../mdb.css";
import { SiteLinks } from "../site-links";
import { BookingTracker, Inquiry } from "../leads";
import { ProofStrip, Pricing, Process, QuickFAQ } from "../conversion";
import "../conversion.css";
import { pageHead } from "../seo";
import { Founder, Testimonials } from "../proof";
import { studies } from "../cases";
import "../repair.css";
import "../shore.css";
import { Showcase } from "../showcase";
import { Transformation } from "../Transformation";
import { SearchStory } from "../SearchStory";
import { BookingFlow } from "../ShoreMotion";
import { usePortfolioMotion } from "../portfolio-motion";
import {Universe,DeviceLab,AreaMap,Calculator,Engine,Daylight} from '../Ultimate';
import '../rhythm.css';
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...pageHead("/").meta,
      { name: "theme-color", content: scrollScrubTheme.background },
    ],
    links: [
      ...pageHead("/").links,
      { rel: "manifest", href: sitePath("/site.webmanifest"), crossOrigin: "use-credentials" },
      { rel: "apple-touch-icon", href: sitePath("/icon180.png") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Muskoka Digital Boost",
          url: "https://muskokadigitalboost.ca/",
          email: "asuter@muskokadigitalboost.ca",
          areaServed: pages.filter((p) => p.g === 2).map((p) => p.title),
        }),
      },
    ],
  }),
  component: Home,
});
const path = sitePath("/mdb-work/");
const pieces = [
  [
    "glass",
    "Caliber Glass & Showers",
    "A finished installation gives homeowners a reference. They can browse more work, text a photo or request an estimate.",
    "caliberglassandshowers.ca",
  ],
  [
    "muskoka-blackout-tinting",
    "Muskoka Blackout Tinting",
    "A truck at dusk shows the finish. The Gravenhurst location and quote button answer the next two questions.",
    "muskokablackouttinting.ca",
  ],
  [
    "sat",
    "Satellite Specialists",
    "We lead with the signal problem and put the phone number within reach of someone who needs help now.",
    "satellitespecialists.ca",
  ],
  [
    "mobile-mechanic-on-the-go",
    "Mobile Mechanic On The Go",
    "The first screen answers whether the technician can come to your driveway.",
    "onthegomechanic.ca",
  ],
  [
    "volunteer-orillia",
    "Volunteer Orillia",
    "A directory built around availability. Find a weekend role, a one-time event or a student opportunity.",
    "volunteerorillia.ca",
  ],
  ["agency", "Muskoka Digital Boost", "Agency creative for local business owners."],
  [
    "concept1",
    "Loon / 08",
    "Cottage rental concept. A private dock gives guests a reason to check dates.",
  ],
  [
    "concept2",
    "Rockline",
    "Landscape concept. A difficult walk to the lake becomes a site visit request.",
  ],
  ["03", "Would you book this cottage?", "Agency Reel for rental owners. AI footage."],
  ["07", "Can a stranger find your shop?", "Agency Reel about local search. AI footage."],
  ["11", "What does your website show?", "Agency Reel for builders. AI footage."],
  ...["Cover", "The problem", "The decision", "The result", "Next step"].map((t, i) => [
    "slide0" + (i + 1),
    t,
    "Contractor carousel • " + (i + 1) + " of 5",
  ]),
];
function Work() {
  const [filter, F] = useState(0);
  const gallery = usePortfolioMotion(filter);
  return (
    <section className="block" id="work">
      <small>Selected work</small>
      <h2>Built for local businesses.</h2>
      <Universe items={pieces.slice(0,5)} />
      <details className="reelChoice"><summary>Watch the creative showcase: web, ads &amp; reels</summary>
      <Showcase browse={i=>{F(i);requestAnimationFrame(()=>document.querySelector<HTMLElement>('#work > .tabs button[aria-pressed=true]')?.focus({preventScroll:true}));document.querySelector('#work > .tabs')?.scrollIntoView({block:'start'})}} />
      </details>
      <div className="tabs">
        {["Websites", "Advertising", "Reels", "Social", "Search & leads"].map((a, i) => (
          <button key={a} aria-pressed={filter === i} onClick={() => F(i)}>
            {a}
          </button>
        ))}
      </div>
      {filter === 4 ? (
        <article className="console">
          <small>Rockline / Campaign concept</small>
          <h3>From a steep lot to a site visit.</h3>
          <p>
            Local SEO: A page on Muskoka shoreline steps compares stone, slope and access
            requirements.
          </p>
          <p>
            Google Ads: “Steep walk to the dock? Plan a stone path around your slope. Request a site
            visit.”
          </p>
          <p>
            Intake: Collect town, access notes and an optional photo. Record the traffic source and
            assign the inquiry to the estimator.
          </p>
          <p>
            Confirmation: “Thanks for the details. We’ll review access before arranging a visit. A
            photo looking uphill from the dock would help.”
          </p>
          <p>Measure cost per visit booked, then track estimates and signed jobs.</p>
        </article>
      ) : (
        <div ref={gallery} className={"gallery f" + filter}>
          {pieces.map(
            ([id, name, copy, url], i) =>
              (i < 5 ? 0 : i < 8 ? 1 : i < 11 ? 2 : 3) === filter && (
                <article key={id}>
                  {filter === 2 ? (
                    <video
                      preload="none"
                      controls
                      playsInline
                      aria-label={name}
                      src={path + id + ".mp4"}
                      poster={path + id + ".webp"}
                    />
                  ) : (
                    <a href={path + id + ".webp"} target="_blank" rel="noreferrer">
                      <img src={path + id + ".webp"} alt={name + " website or campaign preview; select to enlarge"} loading="lazy" width={1600} height={900} />
                    </a>
                  )}
                  <div>
                    <h3>{name}</h3>
                    <p>{copy}</p>
                    {url && (
                      <div className="projectActions">
                        <a
                          href={pagePath("/case-studies/" + studies[i]!.slug)}
                          aria-label={"Read case study: " + name}
                        >
                          Read case study →
                        </a>
                        <a href={"https://" + url} target="_blank" rel="noreferrer">
                          Visit website ↗
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              ),
          )}
        </div>
      )}
      <div className="demoSuite">
        <nav aria-label="Explore the cottage project"><a href="#transformation">Redesign</a><a href="#seo-demo">Local SEO</a><a href="#booking-flow">Follow-up</a></nav>
        <Transformation />
        <SearchStory />
        <BookingFlow />
      </div>
    </section>
  );
}
function Home() {
  const [group, G] = useState(1);
  const [menu, M] = useState(false);
  const [report, setReport] = useState({ source: "Direct", summary: "" });
  useEffect(() => {
    const desktop = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    let off = false,
      clean = () => {};
    let generation = 0;
    function setup(){
      const pass=++generation;
      clean();clean=()=>{};
      if(!desktop.matches)return;
      Promise.all([import('lenis'),import('gsap')]).then(([{default:Lenis},{gsap}])=>{
        if(off||pass!==generation)return;
        const l = new Lenis({ anchors: false, duration: 0.56, wheelMultiplier: 1, syncTouch:false });
        const tick = (t: number) => l.raf(t * 1000);
        gsap.ticker.add(tick);
        clean = () => {
          gsap.ticker.remove(tick);
          l.destroy();
        };
      });
    }
    setup();desktop.addEventListener('change',setup);
    return () => {
      off = true;
      desktop.removeEventListener('change',setup);
      clean();
    };
  }, []);
  return (
    <main className="mdb" id="main-content">
      <Daylight />
      <a className="skipLink" href="#work">Skip to main content</a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            M(false);
            e.currentTarget.querySelector("button")?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) M(false);
        }}
      >
        <a href={pagePath("/")}>
          <img src={path + "logo.webp"} alt="MDB" width={66} height={32} />
          Muskoka Digital Boost
        </a>
        <button aria-controls="mainNav" onClick={() => M(!menu)} aria-expanded={menu}>
          {menu ? "Close" : "Menu"}
        </button>
        <nav id="mainNav" aria-label="Main" data-lenis-prevent="" className={menu ? "open" : ""} onClick={() => M(false)}>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#process">How it works</a>
          <a href="#studio">About</a>
          <a href={pagePath("/faq")}>FAQ</a>
          <a className="mobileBook" href={book}>
            Request a Strategy Call
          </a>
        </nav>
        <a className="call" href={book}>
          Request a Strategy Call
        </a>
      </header>
      <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />

      <ProofStrip />
      <Work />
      <BookingTracker />
      <Testimonials />
      <section className="block" id="services">
        <small>Services</small><h2>How customers find you.</h2>
        {pages.slice(0, 3).map((p, i) => (
          <a key={p.slug} href={pagePath("/" + p.slug)} className="rowlink">
            <span className="serviceNo" aria-hidden="true">0{i + 1}</span>
            <strong>{p.title}</strong>
            <span className="serviceIntro">{p.intro}</span><span className="serviceArrow" aria-hidden="true">↗</span>
          </a>
        ))}
        <details className="moreServices"><summary>Social media, video, branding and lead automation</summary>
          {pages.slice(3, 7).map(p => <a key={p.slug} className="rowlink" href={pagePath("/" + p.slug)}><strong>{p.title}</strong><span>{p.intro}</span>↗</a>)}
        </details>
      </section>
      <div className="block"><DeviceLab/><Engine/></div>
      <Process />
      <Pricing />
      <div className="block"><Calculator/></div>
      <Founder />
      <div className="block"><AreaMap/></div>
      <QuickFAQ />
      <section className="block secondaryTools" aria-label="Planning tools">
        <details><summary>Explore free audit and planning tools</summary>
          <p>Check your website or explore an estimate before sending an inquiry. These tools provide planning guidance; they do not guarantee results.</p>
          <Tools onReport={setReport} />
        </details>
      </section>
      <section id="guides" className="block">
        <h2>Local marketing guides.</h2>
        <div className="tabs">
          {groups.slice(1).map((g, i) => (
            <button key={g} aria-pressed={group === i + 1} onClick={() => G(i + 1)}>
              {g}
            </button>
          ))}
        </div>
        {group === 2 && (
          <iframe
            title="Explore Muskoka and Simcoe County"
            loading="lazy"
            width="100%"
            height="340"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-80.55%2C44.15%2C-78.75%2C45.54&amp;layer=mapnik"
          />
        )}
        <div className="guide">
          {pages
            .filter((p) => p.g === group)
            .map((p) => (
              <a key={p.slug} href={pagePath("/" + p.slug)}>
                {p.title} ↗
              </a>
            ))}
        </div>
      </section>
      <Inquiry source={report.source} summary={report.summary} />
      <footer className="block">
        <small>Muskoka Digital Boost · Orillia, Ontario</small>
        <a href="#main-content">Back to top ↑</a>
        <SiteLinks />
      </footer>
    </main>
  );
}
