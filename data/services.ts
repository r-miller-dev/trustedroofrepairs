import type { ComponentType, SVGProps } from "react";
import type { AccentName } from "@/lib/design-tokens";
import {
  ChimneyIcon,
  GutterIcon,
  HealthCheckIcon,
  LeakIcon,
  TileIcon,
} from "@/components/ui/icons";

export type Service = {
  /** Stable key — also the accent lookup and the analytics label. */
  id: string;
  /**
   * Path on the new site. Slugs match the live site (no /services/ prefix) so
   * existing links and bookmarks still resolve — see the rebuild plan, §7.
   * `null` for offerings that live inside /services rather than on their own page.
   */
  href: string | null;
  /** Card heading. */
  title: string;
  /** Formal name, for nav, schema and page titles. */
  formalName: string;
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

export const services: Service[] = [
  {
    id: "gutters",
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
    href: null,
    title: "General Roof Health Checks",
    formalName: "General Roof Health Checks",
    description:
      "Worried about your roof after a bad storm? We can come and take a look, take some photos for you, and give you honest peace of mind.",
    accent: "graphite",
    icon: HealthCheckIcon,
  },
];
