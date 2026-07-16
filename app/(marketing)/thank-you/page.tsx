import { contact } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { LeadConversion } from "@/components/analytics/LeadConversion";

/**
 * The post-submit confirmation, and where the `generate_lead` conversion fires
 * (via <LeadConversion/>). The contact form routes here on a successful
 * Web3Forms submission.
 *
 * `noindex`: this is a per-visitor endpoint with no standalone search value, and
 * — more importantly — indexing it lets it be reached without submitting, which
 * would fire the conversion on organic visits and inflate the lead count. The
 * live site set the same header on /thank-you.html.
 */
export const metadata = buildMetadata({
  title: "Thank You",
  description:
    "Thanks for your quote request — Trusted Roof Repairs will be in touch shortly.",
  path: "/thank-you",
  robots: { index: false, follow: true },
});

export default function ThankYouPage() {
  return (
    <section className="py-band flex flex-1 items-center justify-center px-4">
      <LeadConversion />
      <div className="border-limestone-200 w-full max-w-2xl rounded-2xl border bg-white p-8 text-center shadow-sm sm:p-10">
        <span className="bg-moss-50 text-moss-600 mx-auto flex h-16 w-16 items-center justify-center rounded-full">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-8 w-8"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m8.5 12.5 2.5 2.5 4.5-5" />
          </svg>
        </span>
        <h1 className="text-display-sm mt-6">
          Thanks — your request has been sent
        </h1>
        <div className="rule-pitch mx-auto mt-4 h-1 w-16 rounded-full" />
        <p className="text-ink-700 mx-auto mt-5 max-w-md text-lg">
          We&apos;ve got your details and will get back to you as soon as we can
          during working hours. If it&apos;s urgent, the quickest way to reach us
          is below.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href={contact.phoneHref} data-track="call" size="lg">
            <PhoneIcon />
            Call {contact.phoneDisplay}
          </Button>
          <Button
            href={contact.whatsappHref}
            data-track="whatsapp"
            variant="whatsapp"
            size="lg"
          >
            <WhatsAppIcon />
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}
