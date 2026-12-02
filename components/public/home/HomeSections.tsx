/**
 * Home page (S1), in the Suente brand suite (D-093), coloured the way the presentation's mockups
 * are (D-094): Vintage Paper carries the page, Burgundy is the ink, and the colour arrives on the
 * things collected on it. Nine scenes: the stamped postcard on a little pile of brand stationery
 * (a striped card, a harlequin swing tag, washi tape, the stickers), "wish you were here" on a
 * Faded Blue sheet, three postcards that turn over (Terracotta, Burgundy, Faded Blue), the four stamps on a
 * Burgundy sheet, a sheet of occasion stamps, the first tap, the washi tape, a year in one
 * envelope, and quick answers.
 * Motion follows Emil Kowalski (see components/motion/*); references are noted per section.
 */
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/motion/InView";
import { Odometer } from "@/components/motion/Odometer";
import { PostcardFlip } from "@/components/motion/PostcardFlip";
import { PostcardRack, type RackItem } from "@/components/motion/PostcardRack";
import { ExpandBand, ScrollFill } from "@/components/motion/ScrollScenes";
import { Postmark } from "@/components/paper/Postmark";
import { HeartSeal } from "@/components/stamps/HeartSeal";
import { Stamp } from "@/components/stamps/Stamp";
import { InkLink } from "@/components/ui/InkButton";
import { IconCheck } from "@/components/ui/icons";
import { STAMPS, WORLD_FILL } from "@/config/stamps";
import { StampedWord } from "@/components/brand/StampedWord";
import { Sticker } from "@/components/brand/Sticker";
import type { StickerName } from "@/config/brand";
import type { StampKind } from "@/lib/services/types";
import { STAMP_KINDS } from "@/lib/services/types";
import { GoodToKnowBento } from "./GoodToKnow";
import { HypeToTap } from "./HypeToTap";
import { CodeTicket, OCCASION_ICONS, PostcardBack } from "./HomeArt";
import { YearInEnvelope } from "./YearInEnvelope";
import "./home.css";

const v = (o: Record<string, string | number>) => o as CSSProperties;

// ─── 1. Hero: "Greetings from someone who MISSES YOU" ───────────────────────

/** The brand stickers scattered round the hero postcard: position (% of the stage), turn, size. */
const HERO_STICKERS: { name: StickerName; x: string; y: string; r: number; w: string; wide?: boolean }[] = [
  { name: "bouquet", x: "-14%", y: "30%", r: -12, w: "clamp(4.75rem, 3rem + 6vw, 9rem)" },
  { name: "postage-stamp", x: "90%", y: "-8%", r: 9, w: "clamp(4.25rem, 2.75rem + 5vw, 7.5rem)" },
  { name: "wax-seal", x: "-8%", y: "78%", r: 8, w: "clamp(4.25rem, 2.75rem + 5vw, 7.5rem)" },
  { name: "record-player", x: "91%", y: "44%", r: -7, w: "clamp(4.75rem, 3rem + 6vw, 9rem)" },
  { name: "typewriter", x: "-34%", y: "64%", r: -5, w: "8.25rem", wide: true },
  { name: "envelope", x: "112%", y: "8%", r: 6, w: "8.5rem", wide: true },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hm-hero">
      <div className="wrap hm-hero__inner">
        <div className="hm-hero__stage">
          {/* a little pile of the brand's stationery under the postcard (pp. 19, 21): a Faded Blue
              striped card and a harlequin swing tag, each showing only an edge */}
          <span aria-hidden className="hm-hero__under hm-hero__under--stripes band-stripes" />
          <span aria-hidden className="hm-hero__under hm-hero__under--tag band-harlequin" />
          <div className="hm-hero__card edge-checker">
            {/* washi tape holding the postcard down (p.13); on phones the corners belong to the stickers */}
            <span aria-hidden className="hm-hero__tape hm-hero__tape--a tape max-md:hidden">
              Suente
            </span>
            <span aria-hidden className="hm-hero__tape hm-hero__tape--b tape max-md:hidden">
              <span className="script">Suente</span>
            </span>
            <p className="hm-hero__tag tag">A ceramic envelope · tap the heart to open</p>
            <h1 id="hero-title" className="hm-hero__title">
              <span className="script hm-hero__greet">Greetings from someone who</span>
              <StampedWord text="Misses you" stacked delay={260} className="display ink-worn hm-hero__word" />
            </h1>
            <p className="hm-hero__lede">
              Photos, a letter in your own words, your voice and a song, inside a ceramic envelope. They hold their phone to the heart, and it opens like a real
              letter. No app, no login, no occasion needed.
            </p>
            <div className="hm-hero__ctas">
              <InkLink href="/claim" size="lg">
                Claim your code
              </InkLink>
              <InkLink href="/recover" variant="secondary" size="lg">
                Find my link
              </InkLink>
            </div>
          </div>
          <ul aria-hidden className="hm-hero__stickers">
            {HERO_STICKERS.map((s, i) => (
              <li
                key={s.name}
                className={s.wide ? "hm-hero__sticker hm-hero__sticker--wide" : "hm-hero__sticker"}
                style={v({ "--x": s.x, "--y": s.y, "--i": i })}
              >
                <Sticker name={s.name} width={s.w} rotate={s.r} priority />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── 2. How it works: three postcards that turn over ───────────────────────

const STEPS: { title: string; scene: string; art: ReactNode; message: string; to: string; tilt: string }[] = [
  {
    title: "Claim your code",
    scene: "hm-scene--sun",
    art: <CodeTicket />,
    message: "It's on the card in the box, or in the email we sent you. Type it in and the envelope is yours. No account, no password.",
    to: "To: you, the sender",
    tilt: "-2.5deg",
  },
  {
    title: "Fill the four stamps",
    scene: "hm-scene--sky",
    art: (
      <div className="hm-four">
        {STAMP_KINDS.map((k, i) => (
          <span key={k} style={v({ "--r": `${[-8, 5, -4, 7][i]}deg` })}>
            <Stamp kind={k} width={56} rotate={0} />
          </span>
        ))}
      </div>
    ),
    message: "Photos, a letter, your voice and a song. Save as you go, and come back for years to change it or add more.",
    to: "To: whoever you miss",
    tilt: "1.5deg",
  },
  {
    title: "They tap the heart",
    scene: "hm-scene--coral",
    art: (
      // the seal on a little cream envelope, so the wax reads on the Burgundy card
      <div className="hm-tapart">
        <span aria-hidden className="hm-tapart__env" />
        <span className="hm-tapart__seal">
          <HeartSeal size={64} glow />
        </span>
      </div>
    ),
    message: "They hold their phone to the heart. The seal lifts, the envelope opens, and the stamps land one by one.",
    to: "To: someone far away",
    tilt: "-1deg",
  },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="section-y scroll-mt-20">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kicker mx-auto">How it works</p>
          <h2 id="how-title" className="display mt-4 text-d1">
            Three postcards, <em>one moment.</em>
          </h2>
          <p className="mt-4 text-lede text-ink-soft">Turn each one over to read the back.</p>
        </div>
        <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-7 lg:gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <PostcardFlip
                label={s.title}
                tilt={s.tilt}
                front={
                  <div className={`hm-front ${s.scene}`}>
                    <div className="hm-scene">
                      <span className="hm-scene__n">{i + 1}</span>
                      <div className="hm-scene__art">{s.art}</div>
                      <h3 className="hm-scene__title">{s.title}</h3>
                    </div>
                  </div>
                }
                back={
                  <PostcardBack
                    message={<p className="hm-hand">{s.message}</p>}
                    to={<span>{s.to}</span>}
                    stamp={<Postmark variant="circle" size={58} rotate={-12} place="SUENTE · BY HAND" ink="red" opacity={0.85} />}
                  />
                }
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── 3. The four stamps: a souvenir rack ───────────────────────────────────

const WORLD: Record<StampKind, { blurb: string; facts: string[]; link: string; count?: [string, string] }> = {
  photos: {
    blurb: "Snapshots tucked into the envelope, with album corners and your captions underneath. They swipe through them like a little album.",
    facts: ["A caption on each", "Made light for any phone", "Reorder any time"],
    link: "Fill the photos stamp",
    count: ["15", "photos"],
  },
  letter: {
    blurb: "Your words on real stationery, in handwriting, readable whether it's one line or a whole page. Dear ___, and a sign-off.",
    facts: ["Handwritten look", "Short or long, it fits", "Any language"],
    link: "Write the letter",
  },
  voice: {
    blurb: "Record in your browser or upload a voice memo. It plays from a little vintage radio, in your own voice.",
    facts: ["Record or upload", "Re-record any time", "Plays on any phone"],
    link: "Record your voice",
    count: ["3:00", "minutes"],
  },
  song: {
    blurb: "Paste a Spotify or Apple Music link. It spins on a record while it plays: the song that sounds like the two of you.",
    facts: ["Spotify or Apple Music", "Official players", "Change it any time"],
    link: "Pick a song",
    count: ["1", "song"],
  },
};

function RackCard({ kind }: { kind: StampKind }) {
  const def = STAMPS[kind];
  return (
    <div className="hm-rackcard postcard">
      <div className="hm-rackcard__scene" style={v({ "--world": WORLD_FILL[kind] })}>
        <span className="script hm-rackcard__greet">Greetings from the</span>
        <span className="hm-rackcard__name">{def.label}</span>
        <span className="hm-rackcard__stamp">
          <Stamp kind={kind} width={92} rotate={-5} />
        </span>
      </div>
    </div>
  );
}

function RackDetail({ kind }: { kind: StampKind }) {
  const def = STAMPS[kind];
  const w = WORLD[kind];
  return (
    <div>
      <p className="eyebrow text-ochre">{def.denomination}</p>
      <h3 className="display mt-3 text-d2">{def.label}</h3>
      {w.count ? (
        <p className="hm-count">
          <Odometer value={w.count[0]} />
          <span className="eyebrow">{w.count[1]}</span>
        </p>
      ) : null}
      <p className="mt-4 max-w-md text-lede text-paper/90">{w.blurb}</p>
      <ul className="mt-6 space-y-2.5">
        {w.facts.map((f) => (
          <li key={f} className="flex items-center gap-3 font-semibold">
            <span className="grid size-6 shrink-0 place-items-center rounded-pill bg-ochre text-ink">
              <IconCheck size={14} strokeWidth={3} />
            </span>
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-7">
        <InkLink href="/claim" variant="quiet">
          {w.link}
        </InkLink>
      </div>
    </div>
  );
}

export function FourStamps() {
  const items: RackItem[] = STAMP_KINDS.map((k) => ({ key: k, name: STAMPS[k].label, card: <RackCard kind={k} />, detail: <RackDetail kind={k} /> }));
  return (
    <section id="stamps" aria-labelledby="stamps-title" className="hm-rack band-burgundy sheet perf-edge scroll-mt-20">
      <div className="wrap section-y">
        <div className="mx-auto max-w-3xl text-center">
          <p className="kicker mx-auto">Four small worlds</p>
          <h2 id="stamps-title" className="display mt-4 text-d1">
            One envelope, <em>four stamps.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lede text-paper/90">Every stamp opens its own little world. Fill one, or all four. Spin the rack.</p>
        </div>
        <PostcardRack items={items} label="The four stamps" className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}

// ─── 4. Occasions: a sheet of stamps ───────────────────────────────────────

const OCCASIONS: { label: string; icon: keyof typeof OCCASION_ICONS; tone: string; value: string }[] = [
  { label: "A birthday far away", icon: "cake", tone: "var(--brand-gold)", value: "1♥" },
  { label: "Long distance", icon: "plane", tone: "var(--brand-blue)", value: "2♥" },
  { label: "Missing home", icon: "house", tone: "var(--brand-sage)", value: "1♥" },
  { label: "Cap and gown", icon: "cap", tone: "var(--paper-deep)", value: "3♥" },
  { label: "Moving abroad", icon: "suitcase", tone: "var(--brand-terracotta)", value: "2♥" },
  { label: "Just because", icon: "heart", tone: "var(--brand-blue)", value: "1♥" },
  { label: "Sunday calls", icon: "sun", tone: "var(--brand-gold)", value: "1♥" },
  { label: "A hard week", icon: "moon", tone: "var(--brand-sage)", value: "2♥" },
  { label: "Get well soon", icon: "flower", tone: "var(--paper-deep)", value: "1♥" },
  { label: "Coffee for two", icon: "cup", tone: "var(--brand-terracotta)", value: "2♥" },
  { label: "A thank-you", icon: "gift", tone: "var(--brand-blue)", value: "1♥" },
  { label: "A year together", icon: "star", tone: "var(--brand-gold)", value: "3♥" },
];

export function Occasions() {
  return (
    <section aria-labelledby="occ-title" className="section-y">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="kicker">No occasion needed</p>
          <h2 id="occ-title" className="display mt-4 text-d1">
            Though people <em>do send one</em> for all sorts.
          </h2>
          <p className="mt-5 max-w-md text-lede text-ink-soft">A birthday, a move, a hard week, a Sunday. Or no reason at all, which is often the best one.</p>
        </div>
        <InView as="ul" effect="stick" className="hm-sheet" aria-label="Some reasons people send one">
          {OCCASIONS.map((o, i) => (
            <li key={o.label} style={v({ "--i": i, "--tilt-in": `${(i % 2 ? 6 : -6)}deg` })}>
              <span className="hm-ostamp-wrap peel" style={v({ "--r": `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` })}>
                <span className="hm-ostamp" style={v({ "--tone": o.tone })}>
                <span className="hm-ostamp__field">
                  <span className="hm-ostamp__value" aria-hidden>
                    {o.value}
                  </span>
                  <span className="hm-ostamp__icon" aria-hidden>
                    {OCCASION_ICONS[o.icon]}
                  </span>
                  <span className="hm-ostamp__label">{o.label}</span>
                </span>
                </span>
              </span>
            </li>
          ))}
        </InView>
      </div>
    </section>
  );
}

// ─── 5. Wish you were here: written across a Faded Blue sheet ──────────────

const STICKERS: { text: string; shape: string }[] = [
  { text: "No app", shape: "hm-stk--circle" },
  { text: "No login", shape: "hm-stk--oval" },
  { text: "Codes never expire", shape: "hm-stk--label" },
  { text: "iPhone & Android", shape: "hm-stk--pennant" },
  { text: "Private by design", shape: "hm-stk--circle hm-stk--paper" },
];

export function Wish() {
  return (
    <ExpandBand aria-labelledby="wish-title" className="hm-wish band-sky perf-edge">
      <div className="wrap section-y text-center">
        <InView as="h2" effect="write" id="wish-title" className="script hm-wish__title">
          Wish you were here.
        </InView>
        <ScrollFill className="hm-wish__fill" text="…so here is the next best thing: a letter that opens at a touch, and keeps for years." />
        <InView as="ul" effect="stick" delay={500} className="hm-stickers" aria-label="What it promises">
          {STICKERS.map((s, i) => (
            <li key={s.text} style={v({ "--i": i, "--tilt-in": `${i % 2 ? 9 : -9}deg` })}>
              <span className={`hm-stk peel ${s.shape}`} style={v({ "--r": `${[-6, 4, -2, 5, -4][i]}deg` })}>
                {s.text}
              </span>
            </li>
          ))}
        </InView>
      </div>
    </ExpandBand>
  );
}

// ─── Between scenes: the brand's washi tape, three rolls crossing (p.13) ─────

const TAPE_STICKERS: StickerName[] = ["wax-seal", "typewriter", "bouquet", "postage-stamp", "record-player", "envelope"];

/** One roll's pattern, printed twice so the strip can run on without a seam. */
function TapeRun({ children }: { children: ReactNode }) {
  return (
    <span className="hm-tapes__run">
      <span className="hm-tapes__print">{children}</span>
      <span className="hm-tapes__print">{children}</span>
    </span>
  );
}

export function TapeCross() {
  const times = Array.from({ length: 6 });
  return (
    <div aria-hidden className="hm-tapes">
      {/* the stamped and the signed rolls cross in an X; the sticker roll is laid over both */}
      <span className="hm-tapes__strip hm-tapes__strip--blue">
        <TapeRun>
          {times.map((_, i) => (
            <span key={i} className="script hm-tapes__script">
              Suente
            </span>
          ))}
        </TapeRun>
      </span>
      <span className="hm-tapes__strip hm-tapes__strip--terracotta">
        <TapeRun>
          {times.map((_, i) => (
            <span key={i} className="display ink-worn hm-tapes__word">
              Suente
            </span>
          ))}
        </TapeRun>
      </span>
      <span className="hm-tapes__strip hm-tapes__strip--cream">
        <TapeRun>
          {/* twice round the set, so one print is longer than the widest screen (no gap) */}
          {[...TAPE_STICKERS, ...TAPE_STICKERS].map((n, i) => (
            <Sticker key={`${n}-${i}`} name={n} width="clamp(2.9rem, 2.2rem + 1.8vw, 4rem)" />
          ))}
        </TapeRun>
      </span>
    </div>
  );
}

// ─── 6–7. What fits → the first tap (pinned, after later.com) ───────────────

export function FirstTap() {
  return <HypeToTap />;
}

// ─── 8. A year in one envelope (pinned scroll story) ───────────────────────

export function Kept() {
  return <YearInEnvelope />;
}

// ─── 9. Good to know: postcard scenes and quick answers ─────────────────────

export function GoodToKnow() {
  return <GoodToKnowBento />;
}
