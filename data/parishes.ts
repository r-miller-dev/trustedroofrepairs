/**
 * The towns and parishes the business covers, and what makes each one specific.
 *
 * This replaces data/locations.ts, which held the honest six the live site
 * claims today. Those six are all still here (Colne, Nelson, Barrowford,
 * Brierfield, Foulridge, Trawden) and their `clientIntro` is the client's own
 * copy, carried over verbatim — see that field.
 *
 * SCOPE — confirmed with the client, July 2026.
 *
 * The rebuild plan's §6 table was reviewed against the actual geography before
 * this file was written, and five things in it turned out to be wrong. All five
 * were put back to the client and the resolution is recorded here, because the
 * plan document still shows the original table:
 *
 *  1. NEWCHURCH-IN-PENDLE IS NOT A SEPARATE PLACE FROM GOLDSHAW BOOTH. It is the
 *     village inside that civil parish. The table listed both, in different
 *     tiers, at different distances — the same place twice. Merged into one
 *     entry, named for the village.
 *
 *  2. PRESTON IS NOT 12–20 MILES AWAY. It is ~28 road miles from Colne, and the
 *     only evidence of work there is `IndustrialRoofRepairsPreston` in the photo
 *     intake — industrial roofing, which the site does not sell. A Tier 3
 *     "your local Preston roofer" page would have been the least true page on
 *     the site. Moved to Tier 4 alongside Blackpool.
 *
 *  3. "CRAVEN" IS NOT THE DISTRICT FOR MOST OF WHAT THE PLAN PUT IN IT. Craven
 *     District Council was abolished on 1 April 2023 and its area is now North
 *     Yorkshire Council, a unitary authority. More to the point, Earby,
 *     Barnoldswick, Kelbrook, Salterforth and Bracewell were never in it —
 *     they are historically West Riding of Yorkshire but have been in Pendle,
 *     Lancashire since 1974. They are the "West Craven" area, which is a name
 *     for a place, not a council. Only Skipton, Gargrave and Cross Hills /
 *     Glusburn are actually North Yorkshire.
 *
 *  4. TWO OF THE PARISH NAMES NO LONGER EXIST. "Haworth, Cross Roads and
 *     Stanbury" was abolished on 1 April 2023 and split into "Cross Roads" and
 *     "Haworth and Stanbury"; "Bracewell and Brogden" was abolished the same day
 *     into Barnoldswick civil parish. See `parish` below.
 *
 *  5. THE TIER BANDS ARE NOT LOAD-BEARING. See `tier`.
 *
 * NAMING — `name` is what people call the place and search for; `parish` is the
 * administrative unit. The plan's table used parish names throughout, which
 * would have shipped an H1 reading "Roof Repairs in Higham-with-West Close
 * Booth" for a village everyone calls Higham. Both are kept: `name` is for
 * humans, `parish` is for the JSON-LD and for anyone checking this file against
 * a council list.
 */

/**
 * Tiers 1–3 are the routine local patch. Tier 4 is NOT "further away" — it is a
 * different kind of claim, and the copy has to say so. See `copyTone`.
 */
export type Tier = 1 | 2 | 3 | 4;

/**
 * Which story a town's page tells.
 *
 * `local` — "your local roofer in {town}", same-day, small-jobs framing. True
 * for the patch the business actually works day to day.
 *
 * `extendedReach` — real projects have happened there, but it is not routine
 * coverage and the client's stated focus is smaller local jobs. The copy has to
 * be project-based ("we've completed roofing projects in Blackpool"), never
 * "your local Blackpool roofer", which would misrepresent the business at
 * 28–45 miles from base.
 *
 * This is derived from `tier` at the bottom of this file rather than typed out
 * per entry, so a Tier 4 town cannot be given `local` copy by a slip of the
 * keyboard. It is the whole reason Tier 4 exists.
 */
export type CopyTone = "local" | "extendedReach";

export type Parish = {
  /** URL segment under /areas. */
  slug: string;
  /** What people call the place. Drives the H1, the title and the copy. */
  name: string;
  /**
   * Which story this town's page tells. NOT settable per entry — it is derived
   * from `tier` where `parishes` is built, which is the point. See CopyTone.
   */
  copyTone: CopyTone;
  /**
   * The civil parish, where it differs from `name` — or where the parish is the
   * only formal name the place has. `null` where `name` is already the
   * administrative name (Colne, Nelson, Skipton...).
   *
   * Two of these were abolished on 1 April 2023 and are recorded as they stand
   * now, not as the rebuild plan's table had them: Bracewell's parish is now
   * Barnoldswick, and Haworth's is "Haworth and Stanbury". Neither change moves
   * the village an inch, which is why the pages still exist — but a parish name
   * in structured data should be one a council would recognise.
   */
  parish: string | null;
  /** Local authority district. Post-2023 names — see the header. */
  district: string;
  /**
   * Ceremonial county. This is NOT decoration: the page title says "Roof
   * Repairs in {name}, {county}", and the plan's example title hardcoded
   * "Lancashire" — which is false for the eleven Yorkshire entries below. The
   * business is Lancashire-based and works across the county border on purpose;
   * telling a Haworth homeowner their village is in Lancashire is not the way to
   * prove local knowledge.
   */
  county: string;
  /**
   * Grouping only — see the header note 5.
   *
   * The rebuild plan labels these "0–5 / 5–12 / 12–20 / 20–40 miles", and for
   * about a third of the list that is simply not the distance. Reedley (~5 mi),
   * Roughlee (~6), Fence (~7) and Bracewell (~7) sit in Tier 3's "12–20" band
   * while Skipton (11) and Haworth (11) sit in Tier 2's "5–12". The bands were
   * an approximation of an editorial grouping, not a rule the list was built to.
   *
   * That grouping is left as the client confirmed it, and the distances below
   * are the real ones. They disagree, and that is fine, because nothing reads
   * `tier` as a distance: copy tone comes off Tier 4 alone, and the hub page
   * groups by tier WITHOUT printing a mileage band, precisely so the site never
   * makes the claim this field cannot support. Do not "fix" the data to fit the
   * bands, and do not print the bands.
   */
  tier: Tier;
  /**
   * Real, checked landmarks — the point of this whole field is that a homeowner
   * reading the page recognises their own village.
   *
   * Every entry here was researched per town and is a real place with a real
   * name. Nothing is filled in to reach a quota: some towns have two, and two is
   * better than three with one invented. Note that Pendle Heritage Centre is
   * Barrowford's, not Colne's, which is the sort of thing that gets guessed
   * wrong — check before adding.
   */
  nearbyLandmarks: string[];
  /**
   * Approximate ROAD miles from the Colne base, rounded to the nearest mile.
   *
   * Road, not straight-line, because it is a van that has to get there and
   * because Pendle Hill means the two diverge sharply — Barley is 4½ miles from
   * Colne as the crow flies and about 8 by road around the hill.
   *
   * Approximate on purpose, and the copy hedges it ("about 8 miles"). These are
   * town-centre to town-centre and are not a quote for anything.
   */
  distanceFromBaseMiles: number;
  /**
   * The client's own words, verbatim from the live site, for the six towns that
   * have them. Real client copy beats anything generated, so the page leads with
   * this where it exists and falls back to the built intro where it does not.
   *
   * `null` is not a gap to fill with invented prose — it means the client has
   * not written about that town, and the generated intro (district, landmarks,
   * distance) says only things this file can back up.
   */
  clientIntro: string | null;
  /**
   * Outward code, where the live site recorded one. `null` elsewhere rather than
   * derived: postcodes are cheap to look up and expensive to get wrong, and a
   * wrong one on a page whose entire job is proving local knowledge is worse
   * than no postcode at all.
   */
  postcode: string | null;
};

/**
 * Tier 4 is `extendedReach`, everything else is `local` — so `copyTone` is
 * computed, not stored. Entries therefore cannot state it, which is the point.
 */
type ParishEntry = Omit<Parish, "copyTone">;

const entries: ParishEntry[] = [
  // ---- Tier 1 — the Colne cluster --------------------------------------
  {
    slug: "colne",
    name: "Colne",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 1,
    nearbyLandmarks: ["Alkincoats Park", "Colne Market", "Boundary Mill"],
    distanceFromBaseMiles: 0,
    clientIntro:
      "Fast, local roof repair callouts across Colne for small jobs that need sorting quickly.",
    postcode: "BB8",
  },
  {
    slug: "nelson",
    name: "Nelson",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 1,
    nearbyLandmarks: ["Marsden Park", "Victoria Park", "Pendle Wavelengths"],
    distanceFromBaseMiles: 3,
    clientIntro:
      "Friendly roof and gutter repair services for Nelson homes, with no minimum job size.",
    postcode: "BB9",
  },
  {
    slug: "barrowford",
    name: "Barrowford",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 1,
    nearbyLandmarks: [
      "Pendle Heritage Centre",
      "Higherford Old Bridge",
      "Higherford Mill",
    ],
    distanceFromBaseMiles: 3,
    clientIntro:
      "Targeted small roof fixes and gutter maintenance for Barrowford properties.",
    postcode: "BB9",
  },
  {
    // Slug stays "trawden", not "trawden-forest". Two reasons, both load-bearing:
    // the live site's /locations/trawden is what the redirects map onto, and
    // data/gallery.ts's `dryrods-trawden` job matches on this slug. Trawden
    // Forest is the parish; Trawden is the village and what anyone searches.
    slug: "trawden",
    name: "Trawden",
    parish: "Trawden Forest",
    district: "Pendle",
    county: "Lancashire",
    tier: 1,
    nearbyLandmarks: ["Wycoller Country Park", "Boulsworth Hill"],
    distanceFromBaseMiles: 3,
    clientIntro:
      "Small roof and chimney maintenance in Trawden with clear quotes and tidy workmanship.",
    postcode: "BB8",
  },
  {
    slug: "laneshaw-bridge",
    name: "Laneshaw Bridge",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 1,
    nearbyLandmarks: ["Emmott Hall", "Wycoller Country Park"],
    distanceFromBaseMiles: 3,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "foulridge",
    name: "Foulridge",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 1,
    nearbyLandmarks: [
      "Foulridge Tunnel",
      "Lake Burwain",
      "Leeds and Liverpool Canal",
    ],
    distanceFromBaseMiles: 2,
    clientIntro:
      "Local roof repair help in Foulridge for leaks, slipped tiles and gutters.",
    postcode: "BB8",
  },

  // ---- Tier 2 ----------------------------------------------------------
  {
    slug: "brierfield",
    name: "Brierfield",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["Leeds and Liverpool Canal", "Brierfield Mill"],
    distanceFromBaseMiles: 4,
    clientIntro:
      "Affordable small roof repair support across Brierfield and nearby estates.",
    postcode: "BB9",
  },
  {
    slug: "earby",
    name: "Earby",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["Earby Old Grammar School", "Earby Beck"],
    distanceFromBaseMiles: 5,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "barnoldswick",
    name: "Barnoldswick",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: [
      "Bancroft Mill Engine Museum",
      "Letcliffe Country Park",
      "Victory Park",
    ],
    distanceFromBaseMiles: 6,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "kelbrook",
    name: "Kelbrook",
    parish: "Kelbrook and Sough",
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["Sough Bridge Mill", "Kelbrook Pottery"],
    distanceFromBaseMiles: 3,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "salterforth",
    name: "Salterforth",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["The Anchor Inn", "Leeds and Liverpool Canal"],
    distanceFromBaseMiles: 5,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "blacko",
    name: "Blacko",
    parish: null,
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["Blacko Tower", "Blacko Hill"],
    distanceFromBaseMiles: 4,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "higham",
    name: "Higham",
    parish: "Higham-with-West Close Booth",
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: [
      "The Four Alls Inn",
      "St John the Evangelist Church",
      "Higham Hall",
    ],
    distanceFromBaseMiles: 8,
    clientIntro: null,
    postcode: null,
  },
  {
    // The rebuild plan listed this village twice — once as "Goldshaw Booth" in
    // Tier 2 and again as "Newchurch-in-Pendle" in Tier 3. Goldshaw Booth is the
    // civil parish (pop. 248); Newchurch in Pendle is the village inside it.
    // One place, one page, named for the village.
    slug: "newchurch-in-pendle",
    name: "Newchurch in Pendle",
    parish: "Goldshaw Booth",
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["St Mary's Church", "Pendle Hill"],
    distanceFromBaseMiles: 7,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "barley",
    name: "Barley",
    parish: "Barley-with-Wheatley Booth",
    district: "Pendle",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["Pendle Hill", "Pendle Way"],
    distanceFromBaseMiles: 8,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "skipton",
    name: "Skipton",
    parish: null,
    district: "North Yorkshire",
    county: "North Yorkshire",
    tier: 2,
    nearbyLandmarks: ["Skipton Castle", "Leeds and Liverpool Canal"],
    distanceFromBaseMiles: 11,
    clientIntro: null,
    postcode: null,
  },
  {
    // Parish was "Haworth, Cross Roads and Stanbury" until 1 April 2023, when it
    // was abolished and split. The village is unchanged and is what people
    // search; the parish field carries the name that exists today.
    slug: "haworth",
    name: "Haworth",
    parish: "Haworth and Stanbury",
    district: "City of Bradford",
    county: "West Yorkshire",
    tier: 2,
    nearbyLandmarks: [
      "Brontë Parsonage Museum",
      "Haworth Main Street",
      "Keighley and Worth Valley Railway",
    ],
    distanceFromBaseMiles: 11,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "oxenhope",
    name: "Oxenhope",
    parish: null,
    district: "City of Bradford",
    county: "West Yorkshire",
    tier: 2,
    nearbyLandmarks: ["Oxenhope Station", "Leeshaw Reservoir"],
    distanceFromBaseMiles: 12,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "clitheroe",
    name: "Clitheroe",
    parish: null,
    district: "Ribble Valley",
    county: "Lancashire",
    tier: 2,
    nearbyLandmarks: ["Clitheroe Castle", "Clitheroe Castle Museum"],
    distanceFromBaseMiles: 13,
    clientIntro: null,
    postcode: null,
  },

  // ---- Tier 3 ----------------------------------------------------------
  {
    slug: "reedley",
    name: "Reedley",
    parish: "Reedley Hallows",
    district: "Pendle",
    county: "Lancashire",
    tier: 3,
    nearbyLandmarks: ["Reedley Marina", "Leeds and Liverpool Canal"],
    distanceFromBaseMiles: 5,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "roughlee",
    name: "Roughlee",
    parish: "Roughlee Booth",
    district: "Pendle",
    county: "Lancashire",
    tier: 3,
    nearbyLandmarks: ["Roughlee Hall", "Pendle Way"],
    distanceFromBaseMiles: 6,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "fence",
    name: "Fence",
    parish: "Old Laund Booth",
    district: "Pendle",
    county: "Lancashire",
    tier: 3,
    nearbyLandmarks: ["Fir Trees Mill", "Wheatley Lane", "Pendle Hill"],
    distanceFromBaseMiles: 7,
    clientIntro: null,
    postcode: null,
  },
  {
    // Parish abolished 1 April 2023 into Barnoldswick civil parish; the hamlet
    // itself is unchanged. St Michael's is Grade I and Norman — it is genuinely
    // the reason anyone knows the name.
    slug: "bracewell",
    name: "Bracewell",
    parish: "Barnoldswick",
    district: "Pendle",
    county: "Lancashire",
    tier: 3,
    nearbyLandmarks: ["St Michael's Church"],
    distanceFromBaseMiles: 7,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "gargrave",
    name: "Gargrave",
    parish: null,
    district: "North Yorkshire",
    county: "North Yorkshire",
    tier: 3,
    nearbyLandmarks: ["Leeds and Liverpool Canal", "Pennine Way"],
    distanceFromBaseMiles: 15,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "cross-hills",
    name: "Cross Hills",
    parish: "Glusburn and Cross Hills",
    district: "North Yorkshire",
    county: "North Yorkshire",
    tier: 3,
    nearbyLandmarks: ["Glusburn Institute"],
    distanceFromBaseMiles: 13,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "keighley",
    name: "Keighley",
    parish: null,
    district: "City of Bradford",
    county: "West Yorkshire",
    tier: 3,
    nearbyLandmarks: [
      "Cliffe Castle Museum",
      "Keighley and Worth Valley Railway",
    ],
    distanceFromBaseMiles: 13,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "silsden",
    name: "Silsden",
    parish: null,
    district: "City of Bradford",
    county: "West Yorkshire",
    tier: 3,
    nearbyLandmarks: [
      "Leeds and Liverpool Canal",
      "Waterloo Mill",
      "St James' Church",
    ],
    distanceFromBaseMiles: 14,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "steeton",
    name: "Steeton",
    parish: "Steeton with Eastburn",
    district: "City of Bradford",
    county: "West Yorkshire",
    tier: 3,
    nearbyLandmarks: ["Airedale General Hospital", "Steeton Hall"],
    distanceFromBaseMiles: 13,
    clientIntro: null,
    postcode: null,
  },
  {
    slug: "cullingworth",
    name: "Cullingworth",
    parish: null,
    district: "City of Bradford",
    county: "West Yorkshire",
    tier: 3,
    nearbyLandmarks: ["Hewenden Viaduct", "Hewenden Reservoir"],
    distanceFromBaseMiles: 15,
    clientIntro: null,
    postcode: null,
  },

  // ---- Tier 4 — Extended Reach -----------------------------------------
  // Not "Tier 3 but further". These are places real projects happened, not
  // places the business runs out to for a gutter clean. `copyTone` below turns
  // that into different words on the page, and it is not optional.
  {
    // Evidence: `ConservatoryRoofBlackpool` in the photo intake. That folder is
    // deliberately NOT published — conservatory roofing is out-of-scope work per
    // the stage-3b sign-off — so this page has no gallery photo to fall back on
    // and uses the generic treatment. The copy claims a roofing project, which a
    // conservatory roof is; it claims nothing about routine local coverage.
    slug: "blackpool",
    name: "Blackpool",
    parish: null,
    district: "Blackpool",
    county: "Lancashire",
    tier: 4,
    nearbyLandmarks: [
      "Blackpool Tower",
      "Blackpool Pleasure Beach",
      "The Promenade",
    ],
    distanceFromBaseMiles: 45,
    clientIntro: null,
    postcode: null,
  },
  {
    // Moved here from the plan's Tier 3. Evidence is
    // `IndustrialRoofRepairsPreston`, also unpublished and also out of scope.
    // At ~28 road miles the "your local roofer" framing was never true.
    slug: "preston",
    name: "Preston",
    parish: null,
    district: "City of Preston",
    county: "Lancashire",
    tier: 4,
    nearbyLandmarks: ["Harris Museum", "Avenham Park", "Miller Park"],
    distanceFromBaseMiles: 28,
    clientIntro: null,
    postcode: null,
  },
];

/**
 * The list every consumer reads.
 *
 * `copyTone` is attached here rather than typed per entry so that Tier 4 and
 * extended-reach copy cannot come apart. If a fifth "we did one job there once"
 * town is added, giving it `tier: 4` is the whole change.
 */
export const parishes: Parish[] = entries.map((entry) => ({
  ...entry,
  copyTone: entry.tier === 4 ? "extendedReach" : "local",
}));

/** Where the business is based — drives the "Colne" emphasis in hero copy. */
export const homeTown = "Colne";

export const parishBySlug = (slug: string): Parish | undefined =>
  parishes.find((parish) => parish.slug === slug);

export const parishesByTier = (tier: Tier): Parish[] =>
  parishes.filter((parish) => parish.tier === tier);

/**
 * Hub page ordering and headings.
 *
 * No mileage in the labels — see the note on `tier`. The band the plan attaches
 * to each tier is wrong for about a third of the list, and a heading is a claim.
 * "Right on our doorstep" is true of everything in Tier 1 and commits to nothing
 * the data has to back.
 */
export const tierLabels: Record<Tier, { title: string; intro: string }> = {
  1: {
    title: "Right on our doorstep",
    intro:
      "Colne and the villages around it. This is where most of our work is, and where we can usually get to you quickest.",
  },
  2: {
    title: "Around Pendle and over the border",
    intro:
      "The rest of Pendle, plus the Craven and West Yorkshire villages we've worked in for years. Still a normal callout for us.",
  },
  3: {
    title: "A bit further out",
    intro:
      "Still very much our patch — worth a ring if you need a small job doing and can give us a little notice.",
  },
  4: {
    title: "Extended reach",
    intro:
      "We've completed roofing projects here, but it isn't routine local coverage. Get in touch to talk about larger jobs.",
  },
};
