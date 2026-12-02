import type { Metadata } from "next";
import { StampedWord } from "@/components/brand/StampedWord";
import { Sticker } from "@/components/brand/Sticker";
import { Postmark } from "@/components/paper/Postmark";
import { PublicShell } from "@/components/public/PublicShell";
import { InkLink } from "@/components/ui/InkButton";
import "@/components/public/interior.css";

export const metadata: Metadata = { title: "Page not found" };

/**
 * Global 404, returned to sender, in the Suente brand (D-093, D-094): a postcard with the checkered
 * edge laid on the paper over a Faded Blue striped card, held down by a strip of tape, "RETURN TO
 * SENDER" stamped on letter by letter, and a cancellation coming down across it. (The recipient's
 * "envelope not found" lives in /t/[slug].)
 */
export default function NotFound() {
  return (
    <PublicShell>
      <section aria-labelledby="nf-title" className="ix-404">
        <div className="wrap ix-404__inner">
          <div className="ix-404__stage">
          <span aria-hidden className="ix-404__under band-stripes" />
          <div className="ix-404__card edge-checker">
            <span aria-hidden className="ix-404__tape tape">
              Address unknown
            </span>
            <h1 id="nf-title">
              <span className="script ix-404__greet">Greetings from nowhere,</span>
              <span className="sr-only">Page not found (404)</span>
              <StampedWord text="Return to sender" delay={150} className="display ink-worn ix-404__word" />
            </h1>
            <span aria-hidden className="ix-404__mark">
              <Postmark variant="circle" size={150} rotate={-14} place="NO SUCH ADDRESS" bottom="ERROR 404" ink="red" opacity={0.9} />
            </span>
            <p className="ix-404__lede">
              The address may have a typo, or the page has moved. If you tapped an envelope and landed here, try holding your phone to the heart again.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <InkLink href="/" size="lg">
                Go to the home page
              </InkLink>
              <InkLink href="/help/tap" variant="secondary" size="lg">
                How to tap the heart
              </InkLink>
            </div>
            <span aria-hidden className="ix-404__sticker ix-404__sticker--a">
              <Sticker name="envelope" width="clamp(4.5rem, 3rem + 5vw, 8rem)" rotate={-10} priority />
            </span>
            <span aria-hidden className="ix-404__sticker ix-404__sticker--b">
              <Sticker name="postage-stamp" width="clamp(4rem, 2.75rem + 4vw, 7rem)" rotate={8} priority />
            </span>
          </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
