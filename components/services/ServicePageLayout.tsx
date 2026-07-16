import Image from "next/image";
import Link from "next/link";
import { contact } from "@/lib/design-tokens";
import type { ListedService } from "@/data/services";
import type { ServicePageContent } from "@/data/service-content";
import { galleryJobs } from "@/data/gallery";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowRightIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

/**
 * The shared shell for the four service pages. Each page is then just its
 * service plus its copy — see data/service-content.ts.
 *
 * WHERE THE LIVE SITE'S TESTIMONIAL USED TO GO
 *
 * Every service page on the live site closes with a customer quote, and all
 * three of them are invented (see CLAUDE.md and data/service-content.ts). This
 * layout has no testimonial slot at all — not an empty one, and not one hidden
 * behind a flag. The section in that position instead pulls the real photographs
 * of this service from data/gallery.ts.
 *
 * That is a straight upgrade rather than a compromise. A stranger's quote asks
 * to be believed; a photograph of the actual chimney does not. It also fails
 * safe: if no job in the gallery matches this service, the section renders
 * nothing rather than reaching for filler.
 *
 * Band rhythm follows app/page.tsx: hero limestone-50, argument white,
 * offers limestone-100, evidence white, FAQs limestone-50, then the shared
 * brand-600 close.
 */
export function ServicePageLayout({
  service,
  content,
}: {
  service: ListedService;
  content: ServicePageContent;
}) {
  const { icon: Icon } = service;

  // Real jobs for this service, newest folder order as gallery.ts lists them.
  // Capped at three: this is a taster pointing at /gallery, not a second gallery.
  const evidence = galleryJobs
    .filter((job) => job.matchedService === service.id)
    .slice(0, 3);

  return (
    <>
      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <span className="text-ink-500 mb-5 inline-flex items-center gap-2 text-sm font-semibold">
              <Icon className="text-brand-700 h-5 w-5" />
              {service.formalName}
            </span>
            <h1 className="text-display-md">{content.heading}</h1>
            <div className="rule-pitch mt-4 h-1 w-20 rounded-full" />
            <p className="text-ink-700 mt-6 text-lg">{content.standfirst}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={contact.phoneHref} size="lg" data-track="call">
                <PhoneIcon />
                Call for a quote
              </Button>
              <Button
                href={contact.whatsappHref}
                variant="whatsapp"
                size="lg"
                data-track="whatsapp"
              >
                <WhatsAppIcon />
                Send a photo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="why-heading">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" title={content.why.title} />
            {content.why.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-700 mt-4 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-band bg-limestone-100"
        aria-labelledby="offers-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="offers-heading"
            title={content.offers.title}
            intro={content.offers.intro}
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {content.offers.items.map((item) => (
              <li key={item.title}>
                <div className="border-limestone-200 flex h-full flex-col rounded-xl border bg-white p-6 shadow-sm">
                  <h3 className="text-ink-900 font-display mb-2 text-xl font-extrabold">
                    {item.title}
                  </h3>
                  <p className="text-ink-700">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {evidence.length > 0 && (
        <section
          className="py-band bg-white"
          aria-labelledby="evidence-heading"
        >
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading
              id="evidence-heading"
              title="This job, on real roofs"
              intro="Photos from jobs of this kind that we've actually done. Taken on site by us, not bought from a stock library."
              align="between"
              action={
                <Link
                  href="/gallery"
                  className="text-brand-700 hover:text-brand-800 inline-flex items-center gap-2 font-semibold"
                >
                  See all our work
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              }
            />

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {evidence.map((job) => {
                const cover = job.images[0];
                return (
                  <li key={job.slug}>
                    <Link
                      href={`/gallery/${job.slug}`}
                      // h-full: the card's border is on this link, not the li,
                      // so without it a job whose title wraps to two lines makes
                      // a visibly taller card than its neighbours.
                      className="group border-limestone-200 ease-out-soft block h-full overflow-hidden rounded-xl border bg-white shadow-sm transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-offset-[-2px]"
                    >
                      <div className="bg-limestone-100 relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="ease-out-soft object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-ink-900 font-display text-lg font-extrabold">
                          {job.title}
                        </h3>
                        <p className="text-ink-500 mt-1 text-sm">
                          {job.images.length} photos
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section
        className="py-band bg-limestone-50"
        aria-labelledby="pitch-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="pitch-heading" title={content.pitch.title} />
            {content.pitch.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-700 mt-4 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="space-y-4 self-center">
            {content.pitch.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="bg-moss-50 text-moss-600 mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-ink-700 text-lg">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading id="faq-heading" title="Common questions" />
          {/* Native disclosure rather than a JS accordion: it is keyboard and
              screen-reader correct for free, works before hydration, and the
              browser's own find-in-page can open it. */}
          <div className="divide-limestone-200 border-limestone-200 divide-y border-t border-b">
            {content.faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="text-ink-900 font-display flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-brand-700 ease-out-soft shrink-0 transition-transform duration-200 group-open:rotate-90">
                    <ArrowRightIcon className="h-5 w-5" />
                  </span>
                </summary>
                <p className="text-ink-700 pb-5">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={content.cta.title} intro={content.cta.intro} />
    </>
  );
}
