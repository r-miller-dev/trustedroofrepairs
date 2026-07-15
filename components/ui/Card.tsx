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
};

const accentEdge: Record<AccentName, string> = {
  moss: "before:bg-moss-600",
  clay: "before:bg-clay-600",
  water: "before:bg-water-600",
  brick: "before:bg-brick-600",
  graphite: "before:bg-graphite-600",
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
  location: string;
  /** 1-5. Rendered as filled/empty stars and as text for screen readers. */
  rating: number;
};

/**
 * Testimonial card.
 *
 * NOTE: there is no reviews data file yet, and that is deliberate. The three
 * testimonials on the live site (Dave T., Sarah M., John P.) are confirmed
 * placeholders and must not ship as real reviews. When real ones arrive from the
 * Google Business Profile they go in `data/reviews.ts` and feed this component.
 */
export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  const { quote, author, location, rating } = testimonial;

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
          <span className="text-ink-500 text-sm">{location}</span>
        </figcaption>
      </figure>
    </Card>
  );
}
