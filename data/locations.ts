/**
 * The towns the business covers.
 *
 * Lifted from the live site's `site-data/locations.json`, which is the only
 * confirmed record of where they actually work — all six are real, and the
 * intro copy is the client's own.
 *
 * SCOPE NOTE: the rebuild plan (§6) proposes expanding this to a Tier 1/2/3
 * geography across Pendle, Craven and the West Yorkshire border, with a
 * researched `neighbourhoods` array and `distanceFromBaseMiles` per town. That
 * is Prompt 5's job and it is a deliberate scope increase that still needs
 * confirming. This file is the honest six the live site claims today; Prompt 5
 * extends the type rather than replacing the source.
 */
export type Location = {
  /** URL segment under /areas. */
  slug: string;
  name: string;
  /** Outward code only — the live site shows these next to the town name. */
  postcode: string;
  /** Client's own copy, verbatim. */
  intro: string;
};

export const locations: Location[] = [
  {
    slug: "colne",
    name: "Colne",
    postcode: "BB8",
    intro:
      "Fast, local roof repair callouts across Colne for small jobs that need sorting quickly.",
  },
  {
    slug: "nelson",
    name: "Nelson",
    postcode: "BB9",
    intro:
      "Friendly roof and gutter repair services for Nelson homes, with no minimum job size.",
  },
  {
    slug: "barrowford",
    name: "Barrowford",
    postcode: "BB9",
    intro:
      "Targeted small roof fixes and gutter maintenance for Barrowford properties.",
  },
  {
    slug: "brierfield",
    name: "Brierfield",
    postcode: "BB9",
    intro:
      "Affordable small roof repair support across Brierfield and nearby estates.",
  },
  {
    slug: "foulridge",
    name: "Foulridge",
    postcode: "BB8",
    intro:
      "Local roof repair help in Foulridge for leaks, slipped tiles and gutters.",
  },
  {
    slug: "trawden",
    name: "Trawden",
    postcode: "BB8",
    intro:
      "Small roof and chimney maintenance in Trawden with clear quotes and tidy workmanship.",
  },
];

/** Where the business is based — drives the "Colne" emphasis in hero copy. */
export const homeTown = "Colne";
