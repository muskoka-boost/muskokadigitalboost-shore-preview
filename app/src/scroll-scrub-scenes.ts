import { pagePath, sitePath } from "./site-path";
import { createElement as el } from "react";
import type { ScrollScrubScene } from "@/components/scroll-scrub/scroll-scrub";
export const book = pagePath("/#inquiry");
export const scrollScrubTheme = {
  accent: "#f4eee2",
  ink: "#ffffff",
  background: "#0c1212",
  muted: "#f0f2ee",
};
const path = sitePath("/assets/world/flight");
export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "shore",
    scroll: 1.9,
    label: "Home",
    clip: path + ".mp4",
    mobileClip: path + "-mobile.mp4",
    poster: path + "-poster.webp",
    mobilePoster: path + "-mobile-poster.webp",
    kicker: "Muskoka & Simcoe County",
    title: "Websites that bring local customers to you.",
    body: "We build websites and run local SEO and Google Ads campaigns for trades, hospitality and service businesses.",
    actions: el(
      "div",
      { className: "pair" },
      el("a", { href: book }, "Request a Strategy Call"),
      el("a", { href: "#work" }, "See our work ↓"),
    ),
  },
];
