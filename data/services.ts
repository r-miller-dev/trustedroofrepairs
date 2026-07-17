import type { ComponentType, SVGProps } from "react";
import type { AccentName } from "@/lib/design-tokens";
import {
  ChimneyIcon,
  GutterIcon,
  HealthCheckIcon,
  LeakIcon,
  TileIcon,
  VeluxIcon,
} from "@/components/ui/icons";

type ServiceBase = {
  /** Stable key — also the accent lookup, the analytics label, and what
   *  `matchedService` in data/gallery.ts is a foreign key against. */
  id: string;
  /**
   * Path on the new site. Slugs match the live site (no /services/ prefix) so
   * existing links and bookmarks still resolve — see the rebuild plan, §7.
   * `null` for offerings that live inside /services rather than on their own page.
   */
  href: string | null;
  /** Formal name, for nav, schema and page titles. */
  formalName: string;
};

/** A service with client-approved copy. These, and only these, render. */
export type ListedService = ServiceBase & {
  listed: true;
  /** Card heading. */
  title: string;
  /** Card body. Lifted verbatim from the live site — real client copy, not filler. */
  description: string;
  /**
   * Which accent this service is colour-coded with. The live site colour-codes
   * service icons and it genuinely helps scanning the grid, so it is kept; each
   * mapping preserves the original hue's intent (green -> moss, orange -> clay,
   * blue -> water, red -> brick), except health checks, where the old purple had
   * no basis in roofing and becomes lead-grey.
   */
  accent: AccentName;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

/**
 * A service the business really sells but which has nothing written about it
 * yet. It exists so that things keyed on a service id — gallery jobs, analytics
 * — can point at something real, without a card appearing on the site that
 * nobody wrote.
 *
 * The split is a union rather than a boolean flag on purpose: an unlisted
 * service has no `title`/`description`/`accent`/`icon` fields *to* fill in, so
 * placeholder copy cannot be parked here "for now" and quietly ship later. To
 * list one, source the client's own wording and move it into ListedService —
 * the compiler will then demand the icon and accent too.
 */
export type UnlistedService = ServiceBase & {
  listed: false;
};

export type Service = ListedService | UnlistedService;

export const services: Service[] = [
  {
    id: "gutters",
    listed: true,
    href: "/gutters",
    title: "Clearing Blocked Gutters",
    formalName: "Gutter Cleaning & Repairs",
    description:
      "Grass growing in your gutters? Water dripping over the edge? We will safely clear out all the leaves and moss so the water flows away properly.",
    accent: "moss",
    icon: GutterIcon,
  },
  {
    id: "broken-tiles",
    listed: true,
    href: "/broken-tiles",
    title: "Fixing Slipped & Broken Tiles",
    formalName: "Slipped & Broken Tile Repairs",
    description:
      "Found a piece of slate on your patio? We will pop up there and replace missing or broken tiles before they cause a damp patch inside your home.",
    accent: "clay",
    icon: TileIcon,
  },
  {
    id: "roof-leaks",
    listed: true,
    href: "/roof-leaks",
    title: "Stopping Small Leaks",
    formalName: "Small Roof Leak Repairs",
    description:
      "Noticed a small drip in the shed, garage, or upstairs ceiling? Don't worry. We will find the hole and patch it up securely for you.",
    accent: "water",
    icon: LeakIcon,
  },
  {
    id: "chimney-repairs",
    listed: true,
    href: "/chimney-repairs",
    title: "Chimney Repairs",
    formalName: "Chimney & Flashing Repairs",
    description:
      "Is your chimney pot cracked or is water getting around the base? We'll repoint the mortar or reset the flaunching to keep it safe.",
    accent: "brick",
    icon: ChimneyIcon,
  },
  {
    id: "health-checks",
    listed: true,
    href: "/health-checks",
    title: "General Roof Health Checks",
    formalName: "General Roof Health Checks",
    description:
      "Worried about your roof after a bad storm? We can come and take a look, take some photos for you, and give you honest peace of mind.",
    accent: "graphite",
    icon: HealthCheckIcon,
  },
  {
    // A real, active service the client confirmed they sell, carved out of the
    // earlier "no new service pages" decision the same way cherry-picker-hire
    // was — but, unlike cherry-picker-hire, it IS listed. Its economics resemble
    // the core roofing services (no day-rate/fuel travel model), so it reuses the
    // shared town-service template and the 31-town copyTone logic as-is.
    //
    // CERTIFICATION: no specific Velux accreditation is held, so nothing here or
    // in the page copy may claim "Velux Certified Installer" or similar. The copy
    // stays at general competence — same discipline as everywhere on this build.
    // "Velux" is used as the genericised term the public searches; the work is
    // fitting and repairing roof windows.
    //
    // Real photo evidence exists and is wired: data/gallery.ts's
    // `velux-windows-keighley-rd-colne` job has matchedService "velux-windows"
    // (and matchedTown "colne"), so the base page shows real work and Colne's
    // town page gets genuine local evidence.
    id: "velux-windows",
    listed: true,
    href: "/velux-windows",
    title: "Fitting & Repairing Velux Windows",
    formalName: "Velux Window Installation & Repairs",
    description:
      "Want more light in a loft, or a leaking roof window put right? We fit new Velux roof windows and repair existing ones — resealing the glazing, renewing the flashing kit, and stopping the drips around the frame.",
    accent: "cedar",
    icon: VeluxIcon,
  },
  {
    // Confirmed by the client as a real service they sell — operated hire, i.e.
    // they supply the machine and work it, which is why the rental company's
    // livery in the gallery photos is the plant supplier rather than a
    // competitor. The id exists so data/gallery.ts's cherry-picker-hire job
    // resolves to something real.
    //
    // Unlisted because nothing is written about it. `reference/` has no copy for
    // it anywhere, there is no icon for it, and all five accents are spoken for,
    // so listing it today would mean inventing a capability claim on a site
    // whose live version is already in trouble for exactly that. It also sits
    // awkwardly under the services band's own heading — "the jobs most roofers
    // say no to because they are too small to bother with ... the whole of what
    // we do" — which would need rewriting before a sixth card makes sense.
    //
    // WARNING: `href` is a forward reference. /cherry-picker-hire does not exist
    // — Prompt CP1 builds it. Nothing renders this today (`listed: false` keeps
    // it out of the grid and footer, and those are the only link sources), so it
    // cannot 404 yet. It becomes a live broken link the moment either this is
    // listed, or Prompt 3c wires gallery jobs to `service.href`. CP1 must land
    // before whichever of those comes first.
    //
    // To list: get the client's wording, add an icon, add a sixth accent to
    // lib/design-tokens.ts (>= 4.5:1 on white and limestone-50, per the note
    // there), and reflow ServicesGrid — six cards at col-span-2 give two rows
    // of three.
    id: "cherry-picker-hire",
    listed: false,
    href: "/cherry-picker-hire",
    formalName: "Operated Cherry Picker Hire",
  },
];

/**
 * The services that actually render. Every consumer that puts a service in front
 * of a visitor — the homepage grid, the footer, the style guide — reads this
 * rather than `services`, so an unlisted service cannot reach the page by
 * someone forgetting to filter.
 */
export const listedServices: ListedService[] = services.filter(
  (service): service is ListedService => service.listed,
);
