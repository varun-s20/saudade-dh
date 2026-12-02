/**
 * BRAND ASSET MAP: the single source for the Suente logo suite and brand illustrations
 * (Brand Presentation, 17/11/2026). Exported as vectors from the presentation into public/brand/
 * (see docs/ASSETS.md). Nothing else in the codebase should reference these paths directly.
 */

export const LOGOS = {
  /** Primary: Gryphius MVB with ink-stamp texture, each letter set on its own angle (p.06). */
  wordmark: { src: "/brand/suente-wordmark.svg", width: 772, height: 155 },
  /** Secondary: the Emmascript signature with rough, inky edges (p.07). */
  script: { src: "/brand/suente-script.svg", width: 759, height: 230 },
  /** Submark: the checkered seal with the stamped S, "ESTD 2027" (p.08). */
  submark: { src: "/brand/suente-submark.svg", width: 425, height: 425 },
} as const;

/** The brand illustrations (p.14): hand-drawn line art with a colour-block outline, like stickers. */
export const STICKERS = {
  "wax-seal": { src: "/brand/stickers/wax-seal.svg", width: 140, height: 140, label: "A wax seal" },
  typewriter: { src: "/brand/stickers/typewriter.svg", width: 154, height: 175, label: "A typewriter" },
  "postage-stamp": { src: "/brand/stickers/postage-stamp.svg", width: 134, height: 150, label: "A postage stamp" },
  bouquet: { src: "/brand/stickers/bouquet.svg", width: 131, height: 160, label: "A bouquet of flowers" },
  envelope: { src: "/brand/stickers/envelope.svg", width: 144, height: 129, label: "Two envelopes" },
  "record-player": { src: "/brand/stickers/record-player.svg", width: 151, height: 125, label: "A record player" },
} as const;

export type StickerName = keyof typeof STICKERS;
