/**
 * <StampedWord>: a headline set like the Suente primary logo (p.06): "each letter individually
 * positioned and rotated rather than sitting on a straight baseline, inspired by the character of
 * individual letter stamps". The angles come from a seed, so server and client agree.
 *
 * Motion (Emil Kowalski): on first view each letter is pressed on like a rubber stamp: it comes
 * down a little larger and lands flat (ease-out, 360ms), one after another (70ms apart). This is a
 * once-per-visit moment, so it may take its time; reduced motion shows the letters in place.
 *
 * Screen readers get the words once (the letters are aria-hidden).
 */
import type { CSSProperties } from "react";
import { hashSeed, r2, seeded } from "@/components/paper/seeded";
import { cn } from "@/lib/utils/cn";
import "./brand.css";

export function StampedWord({
  text,
  className,
  delay = 0,
  /** Each word on its own line. */
  stacked = false,
  /** How far the letters turn and drift (1 = the logo's own amount). */
  wobble = 1,
  animate = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stacked?: boolean;
  wobble?: number;
  animate?: boolean;
}) {
  const rand = seeded(hashSeed(text));
  let i = 0;
  const words = text.split(" ");
  return (
    <span className={cn("sd-stamped", stacked && "sd-stamped--stacked", animate && "sd-stamped--in", className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={`${word}-${w}`} aria-hidden className="sd-stamped__word">
          {[...word].map((ch, c) => {
            const n = i++;
            const style = {
              "--r": `${r2((rand() * 2 - 1) * 4.5 * wobble)}deg`,
              "--y": `${r2((rand() * 2 - 1) * 0.045 * wobble)}em`,
              "--d": `${delay + n * 70}ms`,
            } as CSSProperties;
            return (
              <span key={c} className="sd-stamped__ch" style={style}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
