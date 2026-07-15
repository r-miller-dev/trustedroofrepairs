import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Section heading with the pitch rule under it.
 *
 * The rule is the site's structural motif. The brand mark is a shield and a
 * tick and carries no roofline, so the roof pitch shows up here instead — under
 * every section heading, at the same angle, in brand-600 to clay-600. It is the
 * one thing repeated often enough to read as a signature.
 *
 * `align="between"` puts a link (e.g. "View all areas") on the heading's
 * baseline at md and up, which is the pattern the live site uses on its Areas
 * and Blog bands and is worth keeping.
 */
export function SectionHeading({
  id,
  title,
  intro,
  action,
  onDark = false,
  align = "start",
  className,
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  action?: ReactNode;
  onDark?: boolean;
  align?: "start" | "center" | "between";
  className?: string;
}) {
  const heading = (
    <div className={cn(align === "center" && "flex flex-col items-center")}>
      <h2
        id={id}
        className={cn("text-display-sm", onDark && "text-limestone-50")}
      >
        {title}
      </h2>
      <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />
      {intro && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-lg",
            align === "center" && "text-center",
            onDark ? "text-brand-100" : "text-ink-500",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );

  if (align === "between") {
    return (
      <div
        className={cn(
          "mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
          className,
        )}
      >
        {heading}
        {action}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-10",
        align === "center" && "flex flex-col items-center text-center",
        className,
      )}
    >
      {heading}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
