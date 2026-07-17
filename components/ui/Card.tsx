import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { AccentName } from "@/lib/design-tokens";
import type { ListedService } from "@/data/services";
import { ArrowRightIcon, StarIcon } from "@/components/ui/icons";

/**
 * Tailwind resolves class names statically, so accent classes cannot be built by
 * interpolation (`bg-${accent}-50` compiles to nothing). This map is the price of
 * that, and it is also the only place a service accent turns into styling.
 */
const accentChip: Record<AccentName, string> = {
  moss: "bg-moss-50 text-moss-600 group-hover:bg-moss-100",
  clay: "bg-clay-50 text-clay-600 group-hover:bg-clay-100",
  water: "bg-water-50 text-water-600 group-hover:bg-water-100",
  brick: "bg-brick-50 text-brick-600 group-hover:bg-brick-100",
  graphite: "bg-graphite-50 text-graphite-600 group-hover:bg-graphite-100",
  cedar: "bg-cedar-50 text-cedar-600 group-hover:bg-cedar-100",
};

const accentEdge: Record<AccentName, string> = {
  moss: "before:bg-moss-600",
  clay: "before:bg-clay-600",
  water: "before:bg-water-600",
  brick: "before:bg-brick-600",
  graphite: "before:bg-graphite-600",
  cedar: "before:bg-cedar-600",
};

type CardProps = {
  className?: string;
  children: ReactNode;
  /** Lift on hover. Only for cards that are themselves a link. */
  interactive?: boolean;
};

/**
 * The surface every card-shaped thing on the site sits on. The live site
 * re-declared `bg-white p-8 rounded-xl shadow-lg border border-gray-100` per
 * section, with the values drifting between them; this is that, once.
 */
export function Card({ className, children, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        "border-limestone-200 rounded-xl border bg-white p-6 shadow-sm",
        interactive &&
          "ease-out-soft transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Service card. The whole card is the link target — a 44px "Find out more" link
 * inside an otherwise dead 300px box is a needlessly small tap target on the
 * phones most of this traffic arrives on. The visible link is kept as an
 * affordance but is not separately focusable.
 */
export function ServiceCard({
  service,
  className,
}: {
  // ListedService, not Service: a card needs a title, body, icon and accent, and
  // an unlisted service has none of them. The type makes that a compile error
  // rather than a blank card.
  service: ListedService;
  className?: string;
}) {
  const { title, description, href, accent, icon: Icon } = service;

  const body = (
    <>
      <span
        className={cn(
          "mb-5 inline-flex h-14 w-14 items-center justify-center rounded-lg transition-colors duration-200",
          accentChip[accent],
        )}
      >
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="text-ink-900 font-display mb-2 text-xl font-extrabold">
        {title}
      </h3>
      <p className="text-ink-700 mb-5 flex-grow">{description}</p>
      {href && (
        <span className="text-brand-700 group-hover:text-brand-800 mt-auto inline-flex items-center gap-2 font-semibold">
          Find out more
          <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      )}
    </>
  );

  const shell = cn(
    // The accent reappears as a rule along the top edge, so the colour-coding
    // survives even when the icon is out of the reader's fovea.
    "group relative flex h-full flex-col overflow-hidden",
    "before:absolute before:inset-x-0 before:top-0 before:h-1 before:content-['']",
    accentEdge[accent],
    className,
  );

  if (!href) {
    return (
      <Card className={shell}>
        <div className="flex h-full flex-col pt-2">{body}</div>
      </Card>
    );
  }

  return (
    <Card interactive className={cn(shell, "p-0")}>
      <Link
        href={href}
        className="flex h-full flex-col rounded-xl p-6 pt-8 focus-visible:outline-offset-[-2px]"
      >
        {body}
      </Link>
    </Card>
  );
}

export type Testimonial = {
  quote: string;
  author: string;
  /** ISO 8601: `YYYY-MM-DD` when the exact day is known, `YYYY-MM` when only an
   *  approximate month is (a review that reached us as "38 weeks ago" rather
   *  than a date — see data/reviews.ts). The card shows month + year for both;
   *  the JSON-LD publishes this string verbatim as `datePublished`. */
  date: string;
  /** 1-5. Rendered as filled/empty stars and as text for screen readers. */
  rating: number;
};

const REVIEW_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "2025-02-28" / "2025-10" → "February 2025" / "October 2025". Parses the
 *  YYYY-MM prefix by hand rather than via `new Date` so it is immune to the
 *  timezone rollover that midnight-UTC parsing can cause, and so month-precision
 *  strings are handled identically to full dates. */
function reviewMonth(date: string): string {
  const [year, month] = date.split("-");
  return `${REVIEW_MONTHS[Number(month) - 1]} ${year}`;
}

/**
 * Testimonial card.
 *
 * Fed by real reviews from `data/reviews.ts`. It shows the reviewer's name and
 * the month they left the review (there is no per-review location — see that
 * file). Earlier it carried a warning that these were placeholder; that is gone
 * because the reviews are now genuine.
 */
export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  const { quote, author, date, rating } = testimonial;

  return (
    <Card className={cn("flex h-full flex-col", className)}>
      <figure className="flex h-full flex-col">
        <div
          className="mb-4 flex items-center gap-0.5"
          role="img"
          aria-label={`${rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon
              key={star}
              className={cn(
                "h-5 w-5",
                star <= rating ? "text-clay-600" : "text-limestone-200",
              )}
            />
          ))}
        </div>
        <blockquote className="text-ink-700 mb-5 flex-grow text-lg">
          <p>&ldquo;{quote}&rdquo;</p>
        </blockquote>
        <figcaption className="border-limestone-200 flex items-baseline gap-2 border-t pt-4">
          <span className="text-ink-900 font-semibold">{author}</span>
          <span className="text-ink-500 text-sm">{reviewMonth(date)}</span>
        </figcaption>
      </figure>
    </Card>
  );
}
