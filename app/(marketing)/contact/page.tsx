import { absoluteUrl, contact } from "@/lib/design-tokens";
import { buildMetadata, businessId } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  CheckIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export const metadata = buildMetadata({
  title: "Contact Us | Free Roof Repair Quote in Colne",
  description:
    "Get a fast, free quote for a small roof repair, gutter clean or leak in Colne. Call, WhatsApp a photo, or fill in our quick form — friendly, local, no obligation.",
  path: "/contact",
  ogTitle: "Contact Trusted Roof Repairs | Free Quote in Colne",
  ogDescription:
    "Call, WhatsApp a photo, or send us a message for a free, no-obligation quote on small roof jobs around Colne.",
});

/** The towns shown in the visible "service area" list on the page. A
 *  representative core set, not the full parish list — it should read as the
 *  local patch. (The schema's areaServed is the Tier 1 + Tier 2 list in
 *  lib/seo.ts; this is just the on-page copy.) */
const areasServed = ["Colne", "Trawden", "Foulridge", "Barrowford", "Nelson"];

/**
 * ContactPage JSON-LD.
 *
 * The business itself is no longer redeclared here — the single
 * RoofingContractor node lives in lib/seo.ts and is rendered site-wide by the
 * root layout, so this page references it by @id rather than shipping a second,
 * drift-prone copy. `mainEntity` ties this ContactPage to that business.
 *
 * Still no `review`/`aggregateRating` anywhere, and none may be added while the
 * homepage testimonials are placeholder — see CLAUDE.md.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": absoluteUrl("/contact"),
      url: absoluteUrl("/contact"),
      name: "Contact Trusted Roof Repairs",
      description:
        "Reach your local Colne roofing team for free advice and quotes on small roof repairs.",
      mainEntity: { "@id": businessId },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: absoluteUrl("/contact"),
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <span className="text-ink-500 tracking-label mb-5 inline-block text-sm font-semibold uppercase">
              Get in touch
            </span>
            <h1 className="text-display-md">
              Get that roof problem sorted
            </h1>
            <div className="rule-pitch mt-4 h-1 w-16 rounded-full" />
            <p className="text-ink-700 mt-5 text-lg">
              We&apos;re your local experts for the small jobs the big companies
              ignore. Free quotes, honest advice, and zero pressure — reach us
              whichever way suits you.
            </p>
          </div>
        </div>
      </section>

      {/* Three ways to reach us */}
      <section
        className="py-band bg-white"
        aria-labelledby="reach-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="reach-heading"
            title="Three ways to reach us"
            intro="Choose whatever's easiest. We aim to reply to every message within a couple of hours during the working day."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <ContactCard
              icon={<PhoneIcon className="h-7 w-7" />}
              accent="text-brand-700 bg-brand-50"
              title="Call us"
              body="Prefer a quick chat? Give us a ring. If we're up a ladder and miss you, leave a voicemail and we will call you back."
            >
              <Button
                href={contact.phoneHref}
                data-track="call"
                fullWidth
              >
                {contact.phoneDisplay}
              </Button>
            </ContactCard>

            <ContactCard
              icon={<WhatsAppIcon className="h-7 w-7" />}
              accent="text-whatsapp bg-moss-50"
              title="WhatsApp us"
              badge="Fastest"
              body="Snap a photo of your slipped tile or blocked gutter from the ground and send it over — we can often quote straight from a picture."
            >
              <Button
                href={contact.whatsappHref}
                data-track="whatsapp"
                variant="whatsapp"
                fullWidth
              >
                Message now
              </Button>
            </ContactCard>

            <ContactCard
              icon={<EnvelopeIcon className="h-7 w-7" />}
              accent="text-water-600 bg-water-50"
              title="Email us"
              body="Not in a rush? Drop us an email with your details and what you need doing. We check the inbox daily."
            >
              <Button
                href={contact.emailHref}
                variant="ghost"
                fullWidth
              >
                Send an email
              </Button>
            </ContactCard>
          </div>
        </div>
      </section>

      {/* Form + sidebar */}
      <section
        className="py-band bg-limestone-50"
        aria-labelledby="form-heading"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 lg:flex-row">
          <div className="w-full lg:w-3/5">
            <div className="border-limestone-200 rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
              <h2 id="form-heading" className="text-display-sm">
                Request a free quote
              </h2>
              <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />
              <p className="text-ink-700 mt-4 mb-8 text-lg">
                Fill in a few details and we&apos;ll get back to you to arrange a
                free, no-obligation look.
              </p>
              <ContactForm />
            </div>
          </div>

          <aside className="w-full space-y-6 lg:w-2/5">
            {/* What happens next */}
            <div className="bg-brand-900 on-dark rounded-2xl p-6 shadow-sm sm:p-8">
              <h2 className="text-limestone-50 text-xl font-extrabold">
                What happens next?
              </h2>
              <ol className="mt-6 space-y-5">
                {[
                  {
                    t: "We get back to you",
                    d: "We read your message and reply as quickly as we can to talk through the issue.",
                  },
                  {
                    t: "Free assessment",
                    d: "We arrange a time to pop round and take a look, completely free of charge.",
                  },
                  {
                    t: "Honest quote",
                    d: "We tell you exactly what needs doing at a clear price. No pressure to go ahead.",
                  },
                ].map((step, i) => (
                  <li key={step.t} className="flex gap-4">
                    <span className="bg-brand-600 text-limestone-50 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <strong className="text-limestone-50 block">
                        {step.t}
                      </strong>
                      <span className="text-brand-100 text-sm">{step.d}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Service area + map */}
            <div className="border-limestone-200 rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-ink-900 flex items-center gap-2 text-xl font-extrabold">
                <MapPinIcon className="text-brand-700 h-5 w-5" />
                Our service area
              </h2>
              <p className="text-ink-700 mt-3">
                We keep it local, so we can get to you fast. We cover Colne and
                the surrounding towns:
              </p>
              <ul className="text-ink-700 mt-4 grid grid-cols-2 gap-2 font-medium">
                {areasServed.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <CheckIcon className="text-moss-600 h-4 w-4 shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
              <div className="border-limestone-200 mt-5 overflow-hidden rounded-lg border">
                <iframe
                  title="Map of our Colne base and service area"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37805.51860086307!2d-2.203613768800539!3d53.856860067341856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487b9131654e5803%3A0xc3f8e581dc41e05a!2sColne!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Don't want to fill in a form?"
        intro="The fastest quote of all: take a quick photo of the problem on your phone and WhatsApp it straight to us."
      />
    </>
  );
}

function ContactCard({
  icon,
  accent,
  title,
  body,
  badge,
  children,
}: {
  icon: React.ReactNode;
  accent: string;
  title: string;
  body: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-limestone-200 relative flex flex-col rounded-2xl border bg-white p-6 text-center shadow-sm sm:p-8">
      {badge && (
        <span className="bg-warning-600 absolute top-0 right-0 rounded-bl-lg rounded-tr-2xl px-3 py-1 text-xs font-bold text-white">
          {badge}
        </span>
      )}
      <span
        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${accent}`}
      >
        {icon}
      </span>
      <h3 className="text-ink-900 mt-5 text-xl font-extrabold">{title}</h3>
      <p className="text-ink-700 mt-2 flex-grow text-sm">{body}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
