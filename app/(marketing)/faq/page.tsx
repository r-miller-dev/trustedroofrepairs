import Link from "next/link";
import { absoluteUrl } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { homeTown, parishes } from "@/data/parishes";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * /faq — site-level FAQs.
 *
 * PROVENANCE. Every answer below traces to something already established
 * elsewhere on this site — the service pages, the contact page's "what happens
 * next", the Promise section, the areas hub, or the cherry-picker-hire page.
 * Nothing new is asserted here: no years-established figure, no "fully insured",
 * no accreditation beyond the cherry-picker operator's certification, which is
 * stated exactly as scoped on that page (specific to that service, not a general
 * roofing accreditation). This is the same standard the rest of the rebuild
 * holds to — an FAQ is a tempting place to smuggle in a fresh claim, so it
 * doesn't.
 *
 * ONE SOURCE FOR ANSWER + SCHEMA. Each item's `answer` is a plain string used
 * verbatim in both the on-page `<details>` and the FAQPage JSON-LD, so the two
 * cannot drift. Links are a separate field, rendered under the answer on the
 * page and simply omitted from the schema (which takes plain text). The FAQPage
 * markup is legitimate structured data — real questions with real answers — and
 * carries no review or rating, unlike anything CLAUDE.md rules out.
 */
type Faq = {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
};

const faqs: Faq[] = [
  {
    question: "Which areas do you cover?",
    answer: `We're based in ${homeTown} and work across Pendle, the West Craven villages, the Ribble Valley, and over the border into North and West Yorkshire — ${parishes.length} towns and villages in all. If you're not sure whether we come out to you, ring and ask; the answer is usually yes.`,
    links: [{ label: "See all the areas we cover", href: "/areas" }],
  },
  {
    question: "What roofing jobs do you do?",
    answer:
      "We specialise in the small jobs bigger firms tend to turn down: clearing and repairing gutters, replacing slipped and broken tiles, stopping small leaks, chimney and flashing repairs, and general roof health checks. We also offer operated cherry picker hire when a job needs safe access at height.",
    links: [
      { label: "Browse our roofing services", href: "/services" },
      { label: "Operated cherry picker hire", href: "/cherry-picker-hire" },
    ],
  },
  {
    question: "Do you charge for a quote?",
    answer:
      "No. Quotes are free and there's no obligation. We arrange a time to pop round, take a look, and tell you exactly what needs doing at a clear, upfront price before any work starts — no nasty surprises or hidden fees.",
  },
  {
    question: "How quickly will you get back to me?",
    answer:
      "We aim to reply to every call or message within a couple of hours during the working day. If we're up a ladder and miss you, leave a voicemail and we'll call you back. We know how frustrating it is when tradesmen ignore small jobs, so we value every enquiry.",
  },
  {
    question: "Is there a minimum job size?",
    answer:
      "Not in the towns around us — a single slipped tile, a blocked gutter or a small leak is exactly our kind of work. Small jobs are what we do, not what we squeeze in around bigger ones.",
  },
  {
    question: "How do I get a quote or get in touch?",
    answer:
      "Whichever way suits you. Give us a ring for a quick chat, WhatsApp a photo of the problem from the ground — we can often quote straight from a picture — or send us the details by email or through the contact form.",
    links: [{ label: "Ways to reach us", href: "/contact" }],
  },
  {
    question: "What happens when you come out?",
    answer:
      "We get back to you to talk through the issue, arrange a free look, and then tell you exactly what needs doing at a clear price with no pressure to go ahead. If you do, we treat your property with respect and tidy up after ourselves — when we leave, all the rubbish goes with us.",
  },
  {
    question: "Do you hire out the cherry picker?",
    answer:
      "Yes — as operated hire, not self-drive. We bring a truck-mounted cherry picker and a qualified operator holding the relevant certification for it (IPAF/CSCS as applicable), set it up, work it, and take it away. It's charged by the day, with fuel at cost confirmed when we quote.",
    links: [
      { label: "Cherry picker hire and day rates", href: "/cherry-picker-hire" },
    ],
  },
];

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: `Answers to common questions about our small roof repairs in ${homeTown} and across Pendle — the areas we cover, how free quotes work, how fast we reply, and what's included when we come out.`,
  path: "/faq",
  ogDescription: `Areas covered, free quotes, response times and what to expect when we visit — the small roofing questions we're asked most around ${homeTown}.`,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": absoluteUrl("/faq"),
      url: absoluteUrl("/faq"),
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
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
          name: "FAQ",
          item: absoluteUrl("/faq"),
        },
      ],
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <span className="text-ink-500 tracking-label mb-5 inline-block text-sm font-semibold uppercase">
              Help &amp; advice
            </span>
            <h1 className="text-display-md">Frequently asked questions</h1>
            <div className="rule-pitch mt-4 h-1 w-16 rounded-full" />
            <p className="text-ink-700 mt-6 text-lg">
              The things people most often ask before they get in touch. If your
              question isn&apos;t here, just give us a ring or send a message —
              we&apos;re happy to help.
            </p>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading id="faq-heading" title="Common questions" />
          {/* Native disclosure rather than a JS accordion — keyboard and
              screen-reader correct for free, works before hydration, and
              find-in-page can open it. Matches the service pages' FAQ block. */}
          <div className="divide-limestone-200 border-limestone-200 divide-y border-t border-b">
            {faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="text-ink-900 font-display flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-brand-700 ease-out-soft shrink-0 transition-transform duration-200 group-open:rotate-90">
                    <ArrowRightIcon className="h-5 w-5" />
                  </span>
                </summary>
                <div className="pb-5">
                  <p className="text-ink-700">{faq.answer}</p>
                  {faq.links && (
                    <ul className="mt-4 flex flex-col gap-2">
                      {faq.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="text-brand-700 hover:text-brand-800 group/link inline-flex items-center gap-2 text-sm font-semibold"
                          >
                            {link.label}
                            <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Still got a question?"
        intro="Ring us or WhatsApp a photo of the problem — we'll tell you what it is, what it needs, and what it'll cost. No obligation, no hard sell."
      />
    </>
  );
}
