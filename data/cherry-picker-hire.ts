/**
 * Operated cherry picker hire — rates and page data.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * DO NOT RECALCULATE THESE FIGURES.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * They are client-specified and were computed precisely before they reached this
 * repo. `truckDayRate` is the reference self-drive first-day rate with the
 * client's own ×1.2 markup already applied — it is the client's truck cost plus
 * margin, NOT a competitor's rate reproduced. Re-deriving it from any published
 * price list would produce a number that looks similar and is wrong, and would
 * quietly republish someone else's pricing as this business's own.
 *
 * `operatedDayRate` is `truckDayRate` + a flat £200/day operator fee. That
 * invariant holds across all 14 rows and is stated here so a typo is catchable
 * by eye — it is not a formula to regenerate the column from.
 *
 * WHAT THE RATES DO NOT INCLUDE, and why the page must keep saying so:
 *
 * - **VAT.** Every figure is ex. VAT, matching the trade convention the
 *   reference pricing uses.
 * - **Fuel.** Charged at cost on top, confirmed at quote against distance from
 *   the Colne base. There is no fixed figure and one must not be invented — this
 *   is the same honesty standard the rest of the rebuild is held to.
 *
 * This is a **day-rate service**, not self-drive rental: operated hire is
 * normally a single working-day booking. There is deliberately no multi-day
 * discount ladder — that model exists for customers keeping a machine
 * themselves, which is not what is being sold here. Longer projects are quoted.
 */

export type CherryPickerRate = {
  /** Manufacturer model designation, as the client refers to it. */
  model: string;
  /** Truck only, per day, ex. VAT. */
  truckDayRate: number;
  /** Truck + qualified operator, per day, ex. VAT. What is actually sold. */
  operatedDayRate: number;
};

export const cherryPickerRates: CherryPickerRate[] = [
  { model: "Z10", truckDayRate: 156, operatedDayRate: 356 },
  { model: "V11T", truckDayRate: 180, operatedDayRate: 380 },
  { model: "V12", truckDayRate: 181, operatedDayRate: 381 },
  { model: "V12T", truckDayRate: 194, operatedDayRate: 394 },
  { model: "V12EV", truckDayRate: 220, operatedDayRate: 420 },
  { model: "V12HY", truckDayRate: 220, operatedDayRate: 420 },
  { model: "RT13", truckDayRate: 251, operatedDayRate: 451 },
  { model: "S18", truckDayRate: 257, operatedDayRate: 457 },
  { model: "S18HY", truckDayRate: 288, operatedDayRate: 488 },
  { model: "Z20", truckDayRate: 287, operatedDayRate: 487 },
  { model: "S20J", truckDayRate: 304, operatedDayRate: 504 },
  { model: "Z21", truckDayRate: 305, operatedDayRate: 505 },
  { model: "Z23", truckDayRate: 344, operatedDayRate: 544 },
  { model: "S27", truckDayRate: 395, operatedDayRate: 595 },
];

/** Flat, per day, already included in `operatedDayRate`. Stated on the page. */
export const operatorDayRate = 200;

/**
 * Flat, per day, optional add-on — NOT included in `operatedDayRate` and not
 * added to it by default. Only charged if the customer asks for one at
 * enquiry. Client-specified.
 */
export const banksmanDayRate = 150;

/**
 * What the day rate covers.
 *
 * Every line is something the client confirmed they supply. Nothing here implies
 * an accreditation, an insurance position, or a response time.
 */
export const whatYouGet: { title: string; body: string }[] = [
  {
    title: "The machine and the operator",
    body: "You are not hiring a truck and working out the rest yourself. The day rate covers the cherry picker and a qualified operator to work it.",
  },
  {
    title: "Safe set-up and operation on site",
    body: "We position the truck, set it up, and operate it for the duration of the job — so the working at height, and the responsibility for doing it safely, sits with us.",
  },
  {
    title: "Delivered and collected",
    body: "The machine arrives on site and leaves again with us. There is nothing for you to transport, licence, or store.",
  },
];

/**
 * Suitability, not job history.
 *
 * These say what the machine is *suited to*, not what has been done — the
 * gallery folder is the only record of past cherry-picker work and it does not
 * evidence most of this list. Phrasing that turns a capability into a claim
 * ("we regularly do…", "trusted by…") does not belong here.
 */
export const bestFor: string[] = [
  "Roof access and inspections",
  "Gutter and fascia work at height",
  "Chimney and flue work",
  "Signage and shopfront access",
  "Window cleaning at height",
  "General property maintenance at height",
];
