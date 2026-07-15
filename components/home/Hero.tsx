import Image from "next/image";
import { contact } from "@/lib/design-tokens";
import { homeTown } from "@/data/locations";
import { heroPhoto } from "@/data/photos";
import { Button } from "@/components/ui/Button";
import {
  CheckIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

/**
 * Hero.
 *
 * The live site ships two separate <section>s for this — one `sm:hidden`, one
 * `hidden sm:flex` — with the headline, subhead and CTAs duplicated between
 * them and already drifting apart. This is one structure that reflows, so the
 * copy exists once.
 *
 * What is kept from the live mobile hero, because it is genuinely good: the
 * photo runs full-bleed and the content card pulls up over it. On a phone that
 * puts the headline and the two CTAs above the fold with the photo doing the
 * work behind them. At lg the card chrome dissolves and the same content sits
 * beside the photo.
 *
 * What is NOT kept: the backdrop. Both live hero images are a stock studio shot
 * of a model in a hard hat, and the mobile one has fabricated trust claims
 * baked into it. See data/photos.ts. This uses a real jobsite photo instead —
 * finished roofwork rather than damage, which is also the more honest sell for
 * a repair business.
 */
export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="lg:py-band-lg mx-auto max-w-6xl px-0 sm:px-4 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Photo. Full-bleed on a phone, a framed portrait-ish block at lg —
            the asymmetry is deliberate: a wide letterbox next to a big display
            headline makes both fight for the same horizontal line. */}
        <div className="relative lg:order-2 lg:col-span-5">
          <div
            aria-hidden="true"
            className="bg-brand-100 absolute inset-0 hidden translate-x-4 translate-y-4 rounded-2xl lg:block"
          />
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            width={1024}
            height={768}
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            /* 2:1 on a phone, not 16:10 — a taller crop costs ~45px of fold on
               a 360px screen, which is the difference between the Call button
               being on screen or not. Portrait at lg, where height is free and
               a letterbox next to a big display headline just fights it. */
            className="relative aspect-[2/1] w-full object-cover sm:aspect-[16/10] sm:rounded-2xl sm:shadow-lg lg:aspect-[4/5] lg:shadow-xl"
          />
        </div>

        {/* Content. -mt-12 pulls the card up over the photo on small screens;
            at lg the card becomes plain content on the limestone ground. */}
        <div className="pb-band-sm relative z-10 -mt-12 px-4 sm:-mt-16 sm:px-0 lg:order-1 lg:col-span-7 lg:mt-0 lg:pb-0">
          <div className="border-limestone-200 rounded-2xl border bg-white p-6 shadow-lg sm:p-8 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
            {/* The label is one <span>, not loose text. This <p> is a flex
                container, so `{homeTown} & nearby` would become two anonymous
                flex items and the browser would trim the space between them —
                rendering "Colne& nearby". */}
            <p className="text-ink-500 text-2xs tracking-label mb-3 inline-flex items-center gap-1.5 font-semibold uppercase">
              <MapPinIcon className="text-brand-600 h-3.5 w-3.5 shrink-0" />
              <span>{homeTown} &amp; nearby &middot; No job too small</span>
            </p>

            {/* One step down on mobile. At display-lg the headline runs to five
                lines on a 390px screen and pushes both CTAs past the fold — on
                the device most of this traffic arrives on, and they are the only
                conversion path on the page. */}
            <h1
              id="hero-heading"
              className="text-display-md sm:text-display-lg text-ink-900 mb-4 text-balance"
            >
              We Do The Small Roof Jobs{" "}
              <span className="text-brand-600">
                That Big Companies Won&rsquo;t.
              </span>
            </h1>

            {/* The roof pitch, as page furniture. The mark itself has no
                roofline — it is a shield and a tick — so the trade cue lives in
                the layout instead, here and under every section heading. */}
            <div className="rule-pitch mb-5 h-1 w-20 rounded-full" />

            {/* The examples clause is desktop-only. The live site solves the
                same problem by shipping a shorter mobile subhead from a second
                duplicated <section>; this is one source with one clause that
                reflows out, so the copy cannot drift. Without it, on a 360px
                phone the paragraph runs three lines longer and pushes both CTAs
                past the fold. Colne and the small-jobs line survive at every
                width, which is the part that has to. */}
            <p className="text-ink-700 mb-7 max-w-xl text-base sm:text-lg lg:text-xl">
              Live in{" "}
              <strong className="text-ink-900 font-semibold">{homeTown}</strong>
              ? We&rsquo;re a friendly, local team dedicated to helping you with
              the little things
              <span className="hidden sm:inline">
                {" "}
                &mdash; clearing messy gutters, replacing a single broken tile,
                or checking a small leak
              </span>
              .{" "}
              <strong className="text-ink-900 font-semibold">
                No job is too small for us.
              </strong>
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={contact.phoneHref} size="lg" data-track="call">
                <PhoneIcon />
                Call {contact.phoneDisplay}
              </Button>
              <Button
                href={contact.whatsappHref}
                variant="whatsapp"
                size="lg"
                data-track="whatsapp"
              >
                <WhatsAppIcon />
                WhatsApp Us
              </Button>
            </div>

            <p className="text-ink-500 mt-6 flex items-center gap-2 text-sm font-semibold">
              <CheckIcon className="text-success-600 h-5 w-5 shrink-0" />
              Free advice &amp; no obligation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
