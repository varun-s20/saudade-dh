/**
 * Font loaders for the Suente brand suite (Brand Presentation p.10, DECISIONS.md D-093):
 *
 *   Primary   Gryphius MVB        headers & titles (always capitals)    → --font-brand-display
 *   Secondary Emmascript MVB Std  subheadings, script accents, the hand → --font-brand-script
 *   Support   FreeSerif Medium    body copy and the interface           → --font-brand-serif
 *
 * FreeSerif (GNU FreeFont, GPLv3 + font exception) is self-hosted from styles/fonts/.
 * Gryphius MVB and Emmascript MVB Std are commercial MVB Fonts faces: they need a WEB licence
 * before they can ship (desktop licences and the presentation's embedded copies don't cover a
 * website). Until those files arrive, the closest open (SIL OFL) stand-ins load into the same
 * variables: IM Fell English SC (worn old-style capitals) and Nothing You Could Do (an inky pen
 * hand whose capitals stay legible; La Belle Aurore was tried first, but its G, F and I read as
 * S, J and J).
 *
 * To switch to the licensed faces: put the .woff2 files in styles/fonts/, replace the two
 * `next/font/google` loaders below with `localFont({ src: "../styles/fonts/<file>.woff2", ... })`
 * keeping the same `variable` names, and update docs/ASSETS.md. Nothing else changes.
 *
 * Performance (QA_CHECKLIST §4): `subsets` = what is PRELOADED; other scripts load on demand.
 */
import { IM_Fell_English_SC, Nothing_You_Could_Do } from "next/font/google";
import localFont from "next/font/local";

/** Primary: worn, ink-stamped capitals (stand-in for Gryphius MVB). One weight. */
export const brandDisplay = IM_Fell_English_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brand-display",
  display: "swap",
});

/** Secondary: the inky handwritten signature (stand-in for Emmascript MVB Std). One weight. */
export const brandScript = Nothing_You_Could_Do({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brand-script",
  display: "swap",
});

/** Supporting: FreeSerif, the classic serif for reading text and the interface. */
export const brandSerif = localFont({
  src: [
    { path: "../styles/fonts/freeserif-regular.woff2", weight: "400", style: "normal" },
    { path: "../styles/fonts/freeserif-italic.woff2", weight: "400", style: "italic" },
    { path: "../styles/fonts/freeserif-bold.woff2", weight: "700", style: "normal" },
    { path: "../styles/fonts/freeserif-bolditalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-brand-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const fontVariables = [brandDisplay.variable, brandScript.variable, brandSerif.variable].join(" ");
