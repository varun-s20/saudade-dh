/**
 * <Submark>: the Suente seal (p.08): a circular brand mark in a checkered border, the stamped S at
 * its centre, "ESTD 2027". Fixed colours (Burgundy and Faded Blue), as drawn.
 */
import type { CSSProperties } from "react";
import { LOGOS } from "@/config/brand";
import { cn } from "@/lib/utils/cn";
import "./brand.css";

export function Submark({ size = 120, rotate = 0, className, style, label }: { size?: number | string; rotate?: number; className?: string; style?: CSSProperties; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static vector art from the brand map
    <img
      src={LOGOS.submark.src}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={LOGOS.submark.width}
      height={LOGOS.submark.height}
      className={cn("sd-submark", className)}
      style={{ width: size, height: "auto", rotate: rotate ? `${rotate}deg` : undefined, ...style }}
      decoding="async"
      draggable={false}
    />
  );
}

/** The secondary logo: the Emmascript signature, painted in the current text colour. */
export function ScriptLogo({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span role="img" aria-label="Suente" className={cn("sd-scriptlogo", className)} style={style} />
  );
}
