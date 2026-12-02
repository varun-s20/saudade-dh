/**
 * <Sticker>: one of the Suente brand illustrations (config/brand.ts), stuck on the page a little
 * crooked. Decorative by default (alt=""); pass `label` when the picture carries meaning.
 * `width` is the rendered width in px; the height follows the artwork.
 */
import type { CSSProperties } from "react";
import { STICKERS, type StickerName } from "@/config/brand";
import { cn } from "@/lib/utils/cn";
import "./brand.css";

export function Sticker({
  name,
  width = 120,
  rotate = 0,
  label,
  className,
  style,
  priority,
}: {
  name: StickerName;
  width?: number | string;
  rotate?: number;
  label?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
}) {
  const art = STICKERS[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static vector art from the brand map; next/image adds nothing for SVG
    <img
      src={art.src}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={art.width}
      height={art.height}
      className={cn("sd-sticker", className)}
      style={{ width, height: "auto", rotate: rotate ? `${rotate}deg` : undefined, ...style }}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
