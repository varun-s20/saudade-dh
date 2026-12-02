"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReducedMotionPref } from "@/lib/hooks/useReducedMotionPref";
import { dataSource } from "@/lib/services";
import { useDemo } from "@/lib/state/demo";
import { toast } from "@/lib/state/toast";
import { cn } from "@/lib/utils/cn";
import { scrollToTop } from "@/lib/utils/scroll";

interface LogoProps {
  /** Where the wordmark links to. Pass null to render it without a link (e.g. on the recipient page). */
  href?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** Wordmark heights; the width follows the artwork's 772 × 155 aspect. */
const SIZES = { sm: "h-[1.3rem]", md: "h-[1.6rem]", lg: "h-[2.2rem]" } as const;

/**
 * The primary logo (Brand Presentation p.06): "SUENTE" in Gryphius MVB with ink-stamp texture
 * cut into the letters, each letter set on its own angle. The artwork is public/brand/
 * suente-wordmark.svg, painted through a mask so it takes the text colour (burgundy on paper,
 * cream on burgundy) like a rubber stamp in any ink.
 */
function Wordmark({ size }: { size: keyof typeof SIZES }) {
  return <span aria-hidden className={cn("sd-wordmark", SIZES[size])} />;
}

/**
 * The Suente wordmark. A triple-tap within 600 ms toggles the presenter's Demo Panel
 * (MASTER_BUILD_PROMPT §6.2).
 */
export function Logo({ href = "/", size = "md", className }: LogoProps) {
  const taps = useRef<number[]>([]);
  const reduced = useReducedMotionPref();

  const onPointerUp = (e: React.PointerEvent) => {
    // The Demo Panel only exists on mock data (lib/services: NEXT_PUBLIC_DATA_SOURCE).
    if (dataSource !== "mock") return;
    const now = e.timeStamp;
    taps.current = [...taps.current.filter((t) => now - t < 600), now];
    if (taps.current.length >= 3) {
      taps.current = [];
      e.preventDefault();
      const demo = useDemo.getState();
      const enabled = !demo.enabled;
      demo.setEnabled(enabled);
      if (enabled) demo.setOpen(true);
      toast(enabled ? "Demo panel on" : "Demo panel off");
    }
  };

  const mark = (
    <span className="inline-flex items-center leading-none select-none">
      <Wordmark size={size} />
      <span className="sr-only">Suente</span>
    </span>
  );

  if (href === null) {
    return (
      <span className={cn("inline-block", className)} onPointerUp={onPointerUp}>
        {mark}
      </span>
    );
  }
  return (
    <Link
      href={href}
      className={cn("tap-target inline-flex items-center rounded-soft", className)}
      onPointerUp={onPointerUp}
      onClick={(e) => {
        // Swallow the navigation that the third tap would otherwise trigger.
        if (taps.current.length === 0 && e.detail >= 3) {
          e.preventDefault();
          return;
        }
        // Already on this page (perhaps at /#how): a same-page link wouldn't move, so go back to
        // the top, and drop the #anchor so a reload starts there too.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || window.location.pathname !== href) return;
        e.preventDefault();
        if (window.location.hash) history.replaceState(history.state, "", href);
        scrollToTop({ reduced });
      }}
      aria-label="Suente home"
    >
      {mark}
    </Link>
  );
}
