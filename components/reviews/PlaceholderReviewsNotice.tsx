/**
 * The visible "these are not real reviews" notice.
 *
 * Extracted so the homepage Trust band and the /reviews page show the SAME
 * warning from ONE copy. /reviews is meant to be an honest extension of the
 * homepage treatment, and the brief is explicit that when real reviews replace
 * the placeholders the two must update together rather than drift into two
 * different states. Two hand-copied warnings are exactly that drift; this is the
 * guard against it.
 *
 * The component does NOT gate itself on `reviewsArePlaceholder` — callers do,
 * next to the reviews they render — so that the day the flag goes false, the
 * warning disappears from every surface at once and cannot be left stranded on
 * one page after another has dropped it.
 *
 * No count is stated ("The testimonials below…", not "The three…"): the reviews
 * array is the single source of that, and a hardcoded number-word is exactly the
 * kind of fact this project keeps out of prose so it cannot rot.
 */
export function PlaceholderReviewsNotice() {
  return (
    <div
      role="note"
      className="border-warning-600/30 bg-clay-50 mx-auto mb-8 max-w-3xl rounded-lg border-l-4 p-4"
    >
      <p className="text-clay-600 text-sm font-semibold">
        Placeholder content — not real customer reviews
      </p>
      <p className="text-ink-700 mt-1 text-sm">
        The testimonials below are invented and are here only so this part of the
        site can be designed against realistic content. They must be replaced with
        genuine, attributable reviews from the Google Business Profile before
        launch. Publishing them as-is would breach the DMCC Act 2024.
      </p>
    </div>
  );
}
