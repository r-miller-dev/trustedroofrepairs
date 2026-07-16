import { contact } from "@/lib/design-tokens";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/**
 * The closing conversion band. Shared, because Prompt 4's service pages close
 * the same way — the copy is overridable, the two CTAs are not.
 *
 * The call button overrides the primary variant to a white fill: primary is
 * brand-600, and this band is brand-600, so the stock variant would be an
 * invisible button. Overriding here rather than adding a fourth Button variant
 * keeps the choice at the one call site that needs it — `cn` is tailwind-merge,
 * so bg-white genuinely replaces bg-brand-600 instead of racing it.
 */
export function CtaBand({
  title = "Don't let a small problem become a big one.",
  intro = "Send us a message or give your local Colne team a ring today for a friendly chat about what you need.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section
      className="bg-brand-600 on-dark py-band"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 id="cta-heading" className="text-display-sm text-white">
          {title}
        </h2>
        {/* brand-50, not brand-100: this band is brand-600, and brand-100 on
            brand-600 is 4.23:1 — under WCAG AA's 4.5:1 for this 18px normal-weight
            text (flagged by Lighthouse). brand-50 lifts it to ~5.45:1 while staying
            a shade softer than the white heading. The other on-dark uses of
            brand-100 sit on brand-900/950, where it clears ~9:1 and is fine. */}
        <p className="text-brand-50 mx-auto mt-4 mb-10 max-w-2xl text-lg">
          {intro}
        </p>

        <div className="mx-auto flex max-w-2xl flex-col justify-center gap-4 sm:flex-row">
          <Button
            href={contact.phoneHref}
            size="lg"
            data-track="call"
            className="text-brand-800 hover:bg-limestone-100 bg-white shadow-md sm:flex-1"
          >
            <PhoneIcon />
            Call {contact.phoneDisplay}
          </Button>
          <Button
            href={contact.whatsappHref}
            variant="whatsapp"
            size="lg"
            data-track="whatsapp"
            className="shadow-md sm:flex-1"
          >
            <WhatsAppIcon />
            WhatsApp Us
          </Button>
        </div>
      </div>
    </section>
  );
}
