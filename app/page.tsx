import { CoverStack } from "@/components/motion/CoverStack";
import { FirstTap, FourStamps, GoodToKnow, Hero, HowItWorks, Kept, Occasions, TapeCross, Wish } from "@/components/public/home/HomeSections";
import { PublicShell } from "@/components/public/PublicShell";

/**
 * S1: brand entry, in the Suente brand suite (D-093). The order is a story (D-074): what it is →
 * why it matters → how it works → what goes inside → the moment they open it → when people send
 * one → how it keeps growing → answers. Colour fields alternate (paper and stationery, Faded
 * Blue, paper, Burgundy, Golden Love, paper, washi tape, the seasons, paper, a Terracotta footer;
 * D-094), and the two pinned scroll sequences never run back to back. The four stamps (Burgundy) scroll up over how it works (D-078).
 */
export default function Home() {
  return (
    <PublicShell>
      <Hero />
      <Wish />
      <CoverStack under={<HowItWorks />} over={<FourStamps />} />
      <FirstTap />
      <Occasions />
      <TapeCross />
      <Kept />
      <GoodToKnow />
    </PublicShell>
  );
}
