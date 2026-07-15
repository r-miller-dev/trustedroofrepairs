/**
 * The Trusted Roof Repairs mark.
 *
 * This replaces the live site's brand mark, which was a Font Awesome glyph
 * (`fa-house-chimney-crack`) fetched from a CDN at runtime — not an owned asset,
 * and not something that can legitimately go in the `logo` field of the
 * Organization schema.
 *
 * The mark: a navy shield with a green tick. The shield is the container
 * (protection/trust), the tick is the "honest, upfront, we actually turn up"
 * positioning made visual.
 *
 * One artwork at every size — favicon to header. An earlier cut carried a
 * roofline above the tick, which forced a second, size-dependent variant: blue
 * on the navy shield is only ~2.5:1, so the roofline had to be dropped below
 * 32px anyway. Two drawings to maintain, and the favicon never showed the roof
 * regardless. This is that compact cut promoted to the only cut.
 *
 * Colours are CSS custom properties emitted by the `@theme` block in
 * `app/globals.css`, so this file never hardcodes a hex. The standalone files
 * under `public/brand/` and `app/icon.svg` that `scripts/generate-favicons.mjs`
 * rasterises cannot see those variables, so they duplicate the geometry AND the
 * hexes literally. Change the artwork here and you must change it there, then
 * re-run `npm run brand:icons` and check the 16px output.
 */
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

/** Shield outline. */
const SHIELD_PATH =
  "M32 3.5 L55.5 12.2 Q57.5 13 57.5 15 L57.5 33 Q57.5 50.5 33.2 60.4 " +
  "Q32 60.9 30.8 60.4 Q6.5 50.5 6.5 33 L6.5 15 Q6.5 13 8.5 12.2 Z";

/**
 * Tick. Sized to survive 16px: a stroke of 9 on the 64 grid is ~2.25px there,
 * which is thick enough to stay a shape rather than dissolve into the shield.
 */
const TICK_PATH = "M19 33 L28.5 43 L46 24";

type LogoMarkProps = {
  className?: string;
  style?: CSSProperties;
  /**
   * For navy surfaces. Adds a limestone outline to the shield — a navy shield on
   * a navy band is ~1.5:1 and the silhouette disappears. The artwork inside is
   * unchanged, so this stays the same mark rather than an inverted one.
   */
  onDark?: boolean;
};

export function LogoMark({ className, style, onDark = false }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-12 w-12", className)}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={SHIELD_PATH}
        fill="var(--color-brand-950)"
        stroke={onDark ? "var(--color-limestone-50)" : "none"}
        strokeWidth={onDark ? 2.5 : 0}
      />
      <path
        d={TICK_PATH}
        fill="none"
        stroke="var(--color-whatsapp-bright)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  /** Drop the tagline where the lockup has to fit a tight space. */
  showTagline?: boolean;
  /**
   * Extra classes for the tagline. The header needs it hidden below xl — seven
   * nav items, a phone number and a CTA leave no room for a 40-character
   * strapline until then — but it is not the lockup's business to know that, so
   * the caller says so.
   */
  taglineClassName?: string;
  /**
   * Wordmark in limestone rather than ink, for the navy bands. Also outlines the
   * shield so it does not sink into the band.
   */
  onDark?: boolean;
};

/**
 * Full lockup: mark, business name, and the tagline the live site carries under
 * it. Presentational only — wrap it in whatever <Link> the surface needs and put
 * the accessible name on that.
 *
 * Both text lines are nowrap. Squeezed inside a flex row, the browser will
 * otherwise break "Trusted Roof Repairs" over two lines long before it shrinks
 * anything else — which is exactly what the header did.
 */
export function Logo({
  className,
  showTagline = true,
  taglineClassName,
  onDark = false,
}: LogoProps) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark
        onDark={onDark}
        className="h-11 w-11 shrink-0 sm:h-14 sm:w-14"
      />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display text-xl leading-none font-extrabold tracking-tight whitespace-nowrap sm:text-2xl",
            onDark ? "text-limestone-50" : "text-ink-900",
          )}
        >
          Trusted Roof Repairs
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 text-xs font-medium whitespace-nowrap sm:text-sm",
              onDark ? "text-brand-200" : "text-ink-500",
              taglineClassName,
            )}
          >
            Colne&rsquo;s Specialist for Small Roof Repairs
          </span>
        )}
      </span>
    </span>
  );
}
