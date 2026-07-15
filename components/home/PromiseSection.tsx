import Image from "next/image";
import { promisePhoto } from "@/data/photos";
import { CheckIcon } from "@/components/ui/icons";

/**
 * Our Promise.
 *
 * Copy is the client's own and stays verbatim — it is the most specific,
 * least-generic writing on the site, and each line is a real complaint about
 * the trade rather than a value. "We actually answer the phone" is the whole
 * positioning in five words.
 *
 * This is the page's only dark band, and it sits here on purpose: it breaks a
 * long light scroll immediately before the CTA, so the promise and the ask read
 * as one moment rather than two more sections.
 */
const promises = [
  {
    title: "We actually answer the phone.",
    body: "We know how frustrating it is when tradesmen ignore small jobs. We value every single call or message.",
  },
  {
    title: "Honest, upfront prices.",
    body: "We tell you exactly what it will cost before we start. No nasty surprises or hidden fees.",
  },
  {
    title: "We tidy up after ourselves.",
    body: "We treat your property with respect. When we leave, all the rubbish goes with us.",
  },
];

export function PromiseSection() {
  return (
    <section
      className="bg-brand-900 on-dark py-band"
      aria-labelledby="promise-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="promise-heading"
            className="text-display-sm text-limestone-50"
          >
            Our Promise to You
          </h2>
          <div className="rule-pitch mt-3 mb-8 h-1 w-16 rounded-full" />

          <ul className="space-y-6">
            {promises.map((promise) => (
              <li key={promise.title} className="flex items-start gap-4">
                <span className="bg-brand-800 mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                  {/* whatsapp-bright is only legal on brand-900, which is
                      exactly the ground here. See globals.css. */}
                  <CheckIcon className="text-whatsapp-bright h-5 w-5" />
                </span>
                <div>
                  <strong className="text-limestone-50 font-display block text-lg font-extrabold">
                    {promise.title}
                  </strong>
                  <span className="text-brand-100">{promise.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* The live site tilts this photo 2deg and straightens it on hover. It
            is a small, human touch on an otherwise square page, so it stays —
            the global prefers-reduced-motion rule already neutralises it. */}
        <div className="relative">
          <Image
            src={promisePhoto.src}
            alt={promisePhoto.alt}
            width={1024}
            height={755}
            loading="lazy"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="border-brand-800 ease-out-soft aspect-[4/3] w-full rotate-2 rounded-2xl border-4 object-cover shadow-xl transition-transform duration-300 hover:rotate-0"
          />
        </div>
      </div>
    </section>
  );
}
