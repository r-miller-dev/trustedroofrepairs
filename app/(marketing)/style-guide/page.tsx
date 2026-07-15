import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/Button";
import { Card, ServiceCard, TestimonialCard } from "@/components/ui/Card";
import { Logo, LogoMark } from "@/components/ui/Logo";
import * as Icons from "@/components/ui/icons";
import { listedServices } from "@/data/services";
import {
  accents,
  brand,
  contact,
  ink,
  limestone,
  signal,
} from "@/lib/design-tokens";

export const metadata: Metadata = {
  title: "Style guide — Trusted Roof Repairs",
  description: "Internal design system reference. Not part of the public site.",
  // app/robots.ts will disallow this route (Prompt 7), but that only asks
  // politely and only helps once it exists. noindex is the actual guarantee.
  robots: { index: false, follow: false },
};

/* -------------------------------------------------------------------------- */
/* Local scaffolding — only ever used by this page, so it stays in this file.  */
/* -------------------------------------------------------------------------- */

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-band-sm scroll-mt-24">
      <div className="mb-8">
        <h2 className="text-display-sm">{title}</h2>
        <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />
        {intro && (
          <p className="text-ink-500 mt-4 max-w-2xl text-lg">{intro}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function Swatch({
  name,
  value,
  note,
}: {
  name: string;
  value: string;
  note?: string;
}) {
  return (
    <div>
      <div
        className="border-limestone-200 h-16 rounded-lg border"
        style={{ backgroundColor: value }}
      />
      <p className="text-ink-900 mt-2 text-sm font-semibold">{name}</p>
      <p className="text-ink-500 font-mono text-xs">{value}</p>
      {note && <p className="text-ink-500 mt-1 text-xs">{note}</p>}
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="text-ink-500 mt-4 max-w-3xl text-sm">
      <span className="text-ink-900 font-semibold">Why: </span>
      {children}
    </p>
  );
}

/** A specimen row for the type scale. */
function TypeRow({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className="border-limestone-200 grid gap-2 border-b py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline">
      <code className="text-ink-500 font-mono text-xs">{label}</code>
      <div className={className}>{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

export default function StyleGuidePage() {
  const sections = [
    ["logo", "Logo"],
    ["colour", "Colour"],
    ["type", "Typography"],
    ["scale", "Spacing, radius & shadow"],
    ["buttons", "Buttons"],
    ["cards", "Cards"],
    ["icons", "Icons"],
    ["furniture", "Header & bar"],
  ] as const;

  return (
    <div>
      <header className="bg-brand-900 on-dark text-limestone-50">
        <div className="py-band-sm mx-auto max-w-6xl px-4">
          <p className="text-brand-200 text-2xs tracking-label font-semibold uppercase">
            Internal reference &middot; not linked in nav &middot; noindex
          </p>
          <h1 className="text-limestone-50 text-display-md mt-3">
            Design system
          </h1>
          <p className="text-brand-100 mt-4 max-w-2xl text-lg">
            A refinement of the live trustedroofrepairs.uk identity, not a
            replacement. The deep blue, the action blue, the colour-coded
            service icons and Lexend all carry over. What changed, and why, is
            annotated throughout.
          </p>
          <nav aria-label="Style guide sections" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="border-brand-700 hover:bg-brand-800 inline-flex rounded-lg border px-3 py-1.5 text-sm font-semibold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="pb-band-lg mx-auto max-w-6xl px-4">
        {/* ---------------------------------------------------------------- */}
        <Section
          id="logo"
          title="Logo"
          intro="The live site has no logo. Its mark is a Font Awesome glyph (fa-house-chimney-crack) pulled from a CDN at runtime — not an owned asset, and not valid in the Organization schema's logo field. This is a real one."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="mb-6 text-lg">Lockup</h3>
              <Logo />
              <div className="border-limestone-200 mt-8 border-t pt-6">
                <p className="text-ink-500 mb-4 text-sm">
                  Without tagline, for tight spaces:
                </p>
                <Logo showTagline={false} />
              </div>
            </Card>

            <Card className="bg-brand-900 on-dark border-brand-800">
              <h3 className="text-limestone-50 mb-6 text-lg">On navy</h3>
              <Logo onDark />
              <p className="text-brand-200 mt-8 text-sm">
                Not inverted — outlined. The shield is brand-950 on a brand-900
                band, only 1.5:1 apart, so on its own the silhouette sinks into
                the band. <code className="font-mono text-xs">onDark</code> adds
                a limestone outline and changes nothing else, so the footer and
                the navy CTA bands carry the same artwork as the header rather
                than a second version of the mark.
              </p>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <h3 className="mb-2 text-lg">One cut, every size</h3>
              <p className="text-ink-500 mb-6 text-sm">
                No variants and no size boundary to maintain: the same two paths
                render from 16px to the 512px schema raster, and{" "}
                <code className="text-ink-700 font-mono text-xs">
                  favicon.ico
                </code>{" "}
                carries this artwork at 16, 32 and 48 rather than a different
                drawing per entry. What makes that possible is that nothing sits
                inside the shield except one thick stroke — the tick is 9 on the
                64 grid, which rasterises to ~2.25px at 16 and stays a shape.
              </p>
              <div className="flex flex-wrap items-end gap-8">
                <div className="text-center">
                  <LogoMark className="h-24 w-24" />
                  <p className="text-ink-500 mt-2 font-mono text-xs">96</p>
                </div>
                <div className="flex items-end gap-3">
                  {[64, 48, 32, 24, 16].map((size) => (
                    <div key={size} className="text-center">
                      <LogoMark style={{ width: size, height: size }} />
                      <p className="text-ink-500 text-2xs mt-2 font-mono">
                        {size}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="mb-2 text-lg">Rationale</h3>
              <ul className="text-ink-700 space-y-3 text-sm">
                <li>
                  <span className="text-ink-900 font-semibold">
                    Shield, not a disc.
                  </span>{" "}
                  A disc is a neutral container — it says nothing. A shield is
                  the protection/trust cue the positioning already leans on, and
                  its tapered point gives the mark an orientation a circle never
                  has, so it is recognisable in outline alone.
                </li>
                <li>
                  <span className="text-ink-900 font-semibold">
                    No roofline.
                  </span>{" "}
                  An earlier cut carried one above the tick, in a blue gradient.
                  Blue on this navy is ~2.5:1, so it had to be dropped below
                  32px regardless — which meant two drawings to maintain and a
                  favicon that never showed the roof anyway. Cutting it buys one
                  artwork at every size, and costs the mark its literal
                  reference to the trade. The wordmark says &ldquo;Roof
                  Repairs&rdquo; directly, so the mark does not have to.
                </li>
                <li>
                  <span className="text-ink-900 font-semibold">
                    Tick in the WhatsApp green.
                  </span>{" "}
                  <code className="font-mono text-xs">whatsapp-bright</code>{" "}
                  already exists in the palette and is already sanctioned for
                  exactly this job — a glyph on navy, where it clears 8:1.
                  Reuses the trust signal rather than adding a colour, and it is
                  the only thing inside the shield, so it doubles as the tab
                  signature.
                </li>
                <li>
                  <span className="text-ink-900 font-semibold">
                    Two paths, one stroke weight.
                  </span>{" "}
                  The tick is straight strokes with round caps at weight 9 on
                  the 64 grid — thick enough to hold at 16px. The shield&rsquo;s
                  taper is the only curve, and it is the silhouette, so it stays
                  crisp precisely because nothing crowds it.
                </li>
              </ul>
            </Card>
          </div>

          <Card className="mt-6">
            <h3 className="mb-2 text-lg">Favicon set</h3>
            <p className="text-ink-500 mb-6 text-sm">
              None existed anywhere on the live site. Generated from the SVGs by{" "}
              <code className="text-ink-700 font-mono text-xs">
                npm run brand:icons
              </code>{" "}
              — re-run it after any change to the artwork.
            </p>
            <div className="flex flex-wrap items-end gap-8">
              {(
                [
                  {
                    src: "/brand/logo-mark-512.png",
                    name: "logo-mark-512.png",
                    use: "schema",
                  },
                  {
                    src: "/apple-icon.png",
                    name: "apple-icon.png",
                    use: "180, iOS",
                  },
                  {
                    src: "/brand/icon-192.png",
                    name: "icon-192.png",
                    use: "maskable",
                  },
                  {
                    src: "/brand/icon-512.png",
                    name: "icon-512.png",
                    use: "maskable",
                  },
                ] as const
              ).map(({ src, name, use }) => (
                <div key={name} className="text-center">
                  {/* Plain <img>: these are fixed-size brand assets being shown
                      at 1:1 on an internal page — next/image would add a build
                      dependency on the optimizer for no benefit.
                      eslint-disable-next-line @next/next/no-img-element */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    width={64}
                    height={64}
                    className="border-limestone-200 rounded-lg border"
                  />
                  <p className="text-ink-700 text-2xs mt-2 font-mono">{name}</p>
                  <p className="text-ink-500 text-2xs">{use}</p>
                </div>
              ))}
            </div>
            <Note>
              The Organization JSON-LD on the live site sets{" "}
              <code className="font-mono text-xs">logo</code> to a jobsite
              photo, which is invalid for Google&rsquo;s logo rich result.{" "}
              <code className="font-mono text-xs">logo-mark-512.png</code> is
              the square raster that replaces it in Prompt 7.
            </Note>
          </Card>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="colour"
          title="Colour"
          intro="Every colour the live site actually owns is kept at its exact value. The additions are a warm ground and a service accent set with a reason to exist."
        >
          <h3 className="mb-4 text-lg">Brand blue</h3>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-11">
            {Object.entries(brand).map(([step, value]) => (
              <Swatch
                key={step}
                name={step}
                value={value}
                note={
                  step === "900"
                    ? "live theme-color"
                    : step === "600"
                      ? "live CTA"
                      : undefined
                }
              />
            ))}
          </div>
          <Note>
            Unchanged. brand-900 (#1e3a8a) is the live site&rsquo;s theme-color
            meta and brand-600 (#2563eb) is its CTA blue. Both are kept exactly
            — they are the business&rsquo;s only existing colour equity. They
            are now named by role rather than hardcoded as{" "}
            <code className="font-mono text-xs">bg-blue-900</code> in every
            section.
          </Note>

          <h3 className="mt-12 mb-4 text-lg">Ground &amp; ink</h3>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {Object.entries(limestone).map(([step, value]) => (
              <Swatch key={step} name={`limestone-${step}`} value={value} />
            ))}
            {Object.entries(ink).map(([step, value]) => (
              <Swatch key={step} name={`ink-${step}`} value={value} />
            ))}
          </div>
          <Note>
            The one change to the base palette. The live site sits on slate-50
            (#f8fafc), which is a cold blue-grey; limestone-50 (#faf8f5) is the
            same lightness but warm. Warm ground under a cool blue reads local
            and lived-in — a cold ground under a cool blue is what every SaaS
            dashboard looks like, and this business sells being the opposite of
            that. Ink stays blue-leaning so text feels related to the brand.
          </Note>

          <h3 className="mt-12 mb-4 text-lg">Service accents</h3>
          <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {(
              [
                ["moss", "Gutters", "was green-600"],
                ["clay", "Tiles", "was orange-500"],
                ["water", "Leaks", "was blue-500"],
                ["brick", "Chimney", "was red-600"],
                ["graphite", "Health checks", "was purple-500"],
              ] as const
            ).map(([name, use, was]) => (
              <div key={name}>
                <div className="flex gap-1">
                  {(["50", "100", "600"] as const).map((step) => (
                    <div
                      key={step}
                      className="border-limestone-200 h-16 flex-1 rounded-lg border"
                      style={{ backgroundColor: accents[name][step] }}
                    />
                  ))}
                </div>
                <p className="text-ink-900 mt-2 text-sm font-semibold">
                  {name} &middot;{" "}
                  <span className="text-ink-500 font-normal">{use}</span>
                </p>
                <p className="text-ink-500 font-mono text-xs">
                  {accents[name][600]}
                </p>
                <p className="text-ink-500 mt-1 text-xs">{was}</p>
              </div>
            ))}
          </div>
          <Note>
            The colour-coded-by-service pattern tests well and is kept — it
            genuinely helps people scan a five-card grid. What changed is the
            hues. The live set is stock Tailwind primaries at scattered
            lightness, picked per card, and purple has no basis in roofing. Each
            accent is now drawn from a real roofing material and tuned to a
            similar lightness, so the five read as one family rather than five
            unrelated decisions. All five clear 4.5:1 on white <em>and</em> on
            limestone, so they are safe as icon or text colour on either
            surface. Note the live site only colour-codes on the homepage —
            /services renders every icon blue-400. The pattern should be applied
            consistently or not at all.
          </Note>

          <h3 className="mt-12 mb-4 text-lg">Signal</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Swatch
              name="whatsapp"
              value={signal.whatsapp}
              note="button fill · 5.36:1 w/ white"
            />
            <Swatch
              name="whatsapp-hover"
              value={signal.whatsappHover}
              note="hover"
            />
            <Swatch
              name="whatsapp-bright"
              value={signal.whatsappBright}
              note="glyph on navy only · 5.22:1"
            />
          </div>
          <Note>
            WhatsApp&rsquo;s real brand green (#25d366) is unusable as a button
            fill: white text on it lands at 1.98:1, nowhere near the 4.5:1
            floor. So there are two greens.{" "}
            <code className="font-mono text-xs">whatsapp</code> is darkened
            until it holds white text and still reads as WhatsApp beside the
            glyph; <code className="font-mono text-xs">whatsapp-bright</code> is
            the real green, and is only legal on brand-900, where it clears
            5.22:1 — which is exactly where the announcement bar uses it.
          </Note>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="type"
          title="Typography"
          intro="Lexend stays. Archivo joins it for headings only."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <p className="text-ink-500 text-2xs tracking-label font-semibold uppercase">
                Display
              </p>
              <p className="font-display text-ink-900 mt-2 text-5xl font-extrabold">
                Archivo
              </p>
              <p className="text-ink-500 mt-3 text-sm">
                Headings only, 700&ndash;800. Sturdy and slightly condensed — it
                holds a hero headline at full width without going floppy, and
                reads more signwritten-on-a-van than corporate.
              </p>
            </Card>
            <Card>
              <p className="text-ink-500 text-2xs tracking-label font-semibold uppercase">
                Body &amp; UI
              </p>
              <p className="text-ink-900 mt-2 text-5xl font-semibold">Lexend</p>
              <p className="text-ink-500 mt-3 text-sm">
                Kept from the live site. Drawn specifically to improve reading
                proficiency — the right bias for a homeowner audience skewing
                older. Both are self-hosted by next/font, so the runtime Google
                Fonts request goes away.
              </p>
            </Card>
          </div>

          <div className="mt-10">
            {/* The base layer only gives h1-h4 the display face, so specimens
                rendered in a <div> have to ask for font-display explicitly. */}
            <TypeRow
              label="text-display-lg"
              className="font-display text-ink-900 text-display-lg font-extrabold"
            >
              We Do The Small Roof Jobs That Big Companies Won&rsquo;t
            </TypeRow>
            <TypeRow
              label="text-display-md"
              className="font-display text-ink-900 text-display-md font-extrabold"
            >
              Colne&rsquo;s Specialist for Small Roof Repairs
            </TypeRow>
            <TypeRow
              label="text-display-sm"
              className="font-display text-ink-900 text-display-sm font-extrabold"
            >
              Areas We Cover
            </TypeRow>
            <TypeRow
              label="text-2xl"
              className="font-display text-ink-900 text-2xl font-extrabold"
            >
              Clearing Blocked Gutters
            </TypeRow>
            <TypeRow label="text-lg" className="text-ink-700 text-lg">
              Grass growing in your gutters? Water dripping over the edge?
            </TypeRow>
            <TypeRow label="text-base" className="text-ink-700 text-base">
              We will safely clear out all the leaves and moss so the water
              flows away properly.
            </TypeRow>
            <TypeRow label="text-sm" className="text-ink-500 text-sm">
              Covering Colne, Nelson, Barrowford, Trawden and Foulridge.
            </TypeRow>
            <TypeRow
              label="text-2xs · tracking-label"
              className="text-ink-500 text-2xs tracking-label font-semibold uppercase"
            >
              No job too small
            </TypeRow>
          </div>
          <Note>
            The three display sizes are fluid{" "}
            <code className="font-mono text-xs">clamp()</code> values, so
            headlines scale continuously from 360px to 1920px instead of jumping
            at breakpoints. Line-height and letter-spacing are baked into each
            step, which is what stops them being re-guessed per section — the
            main failure of the live site&rsquo;s ad-hoc approach.
          </Note>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="scale"
          title="Spacing, radius & shadow"
          intro="Small, closed sets. The point is that there is nothing to decide."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            <Card>
              <h3 className="mb-4 text-lg">Spacing</h3>
              <p className="text-ink-500 mb-4 text-sm">
                4px base. Named band tokens set vertical rhythm between page
                sections.
              </p>
              <div className="space-y-2">
                {[
                  ["band-sm", "3rem"],
                  ["band", "4.5rem"],
                  ["band-lg", "6rem"],
                ].map(([name, value]) => (
                  <div key={name} className="flex items-center gap-3">
                    <code className="text-ink-500 w-20 font-mono text-xs">
                      {name}
                    </code>
                    <div
                      className="bg-brand-200 h-3 rounded-sm"
                      style={{ width: value }}
                    />
                    <span className="text-ink-500 text-2xs font-mono">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="mb-4 text-lg">Radius</h3>
              <div className="flex flex-wrap gap-3">
                {/* Written out rather than interpolated: Tailwind resolves class
                    names statically, so `rounded-${r}` compiles to nothing. */}
                {(
                  [
                    ["xs", "rounded-xs"],
                    ["sm", "rounded-sm"],
                    ["md", "rounded-md"],
                    ["lg", "rounded-lg"],
                    ["xl", "rounded-xl"],
                    ["2xl", "rounded-2xl"],
                  ] as const
                ).map(([name, cls]) => (
                  <div key={name} className="text-center">
                    <div
                      className={`bg-brand-100 border-brand-200 h-14 w-14 border ${cls}`}
                    />
                    <p className="text-ink-500 text-2xs mt-1 font-mono">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-ink-500 mt-4 text-sm">
                lg (0.75rem) is the default for buttons and cards. Soft enough
                to read friendly, short of the pill shape that reads as a toy.
              </p>
            </Card>

            <Card>
              <h3 className="mb-4 text-lg">Shadow</h3>
              <div className="flex flex-wrap gap-4">
                {(
                  [
                    ["xs", "shadow-xs"],
                    ["sm", "shadow-sm"],
                    ["md", "shadow-md"],
                    ["lg", "shadow-lg"],
                    ["xl", "shadow-xl"],
                  ] as const
                ).map(([name, cls]) => (
                  <div key={name} className="text-center">
                    <div className={`h-14 w-14 rounded-lg bg-white ${cls}`} />
                    <p className="text-ink-500 text-2xs mt-2 font-mono">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-ink-500 mt-4 text-sm">
                Tinted with brand navy, not black. Black shadows over a warm
                ground go muddy grey; a navy tint keeps the page reading as one
                material.
              </p>
            </Card>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="buttons"
          title="Buttons"
          intro="Three variants. Primary is the blue CTA, whatsapp is the secondary conversion path, ghost is everything else."
        >
          <Card>
            <div className="grid gap-8 lg:grid-cols-3">
              {(
                [
                  ["primary", "Get a Quote", null],
                  ["whatsapp", "WhatsApp Us", Icons.WhatsAppIcon],
                  ["ghost", "See our work", null],
                ] as const
              ).map(([variant, label, Icon]) => (
                <div key={variant}>
                  <p className="text-ink-500 text-2xs tracking-label mb-4 font-semibold uppercase">
                    {variant}
                  </p>
                  <div className="flex flex-col items-start gap-3">
                    {(["lg", "md", "sm"] as const).map((size) => (
                      <Button key={size} variant={variant} size={size}>
                        {Icon && <Icon />}
                        {label}
                      </Button>
                    ))}
                    <Button variant={variant} disabled>
                      Disabled
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-limestone-200 mt-8 border-t pt-8">
              <p className="text-ink-500 text-2xs tracking-label mb-4 font-semibold uppercase">
                In context &mdash; the pairing used on every CTA band
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={contact.phoneHref} size="lg">
                  <Icons.PhoneIcon />
                  {contact.phoneDisplay}
                </Button>
                <Button
                  href={contact.whatsappHref}
                  variant="whatsapp"
                  size="lg"
                >
                  <Icons.WhatsAppIcon />
                  WhatsApp Us
                </Button>
                <Button href="/contact" variant="ghost" size="lg">
                  Get a quote
                </Button>
              </div>
            </div>
          </Card>
          <Note>
            md and lg carry a 44px minimum height. These are thumbed on a phone,
            usually by someone standing in their garden looking up at a gutter,
            and they are the site&rsquo;s only conversion path. Buttons render
            as <code className="font-mono text-xs">&lt;button&gt;</code>,
            next/link, or a plain{" "}
            <code className="font-mono text-xs">&lt;a&gt;</code> depending on{" "}
            <code className="font-mono text-xs">href</code> — so{" "}
            <code className="font-mono text-xs">tel:</code> and WhatsApp links
            stay real anchors.
          </Note>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="cards"
          title="Cards"
          intro="One surface, two compositions. The live site re-declares card styling per section and the values drift between them."
        >
          <h3 className="mb-4 text-lg">Service cards</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listedServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <Note>
            Real copy from the live site, not specimen text. The accent appears
            twice — as the icon chip and as a rule along the top edge — so the
            colour-coding still works when the icon is outside the
            reader&rsquo;s focus. The whole card is the link target; a
            &ldquo;Find out more&rdquo; link inside an otherwise dead 300px box
            is a needlessly small tap target. Health checks has no page of its
            own (it lives inside /services), so its card is deliberately not a
            link.
          </Note>

          <h3 className="mt-12 mb-4 text-lg">Testimonial cards</h3>
          <div className="border-clay-600 bg-clay-50 mb-5 rounded-lg border-l-4 p-4">
            <p className="text-ink-900 text-sm font-semibold">
              Specimen content — not real reviews.
            </p>
            <p className="text-ink-700 mt-1 text-sm">
              The three testimonials on the live site (Dave T., Sarah M., John
              P.) are confirmed placeholders and must not ship. There is
              deliberately no{" "}
              <code className="font-mono text-xs">data/reviews.ts</code> yet:
              creating one would mean writing fake reviews into the repo, where
              they are one import away from going live. Real reviews from the
              Google Business Profile create that file. The text below is
              obviously-fake filler so it cannot be mistaken for the real thing.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                quote:
                  "SPECIMEN TEXT — this is placeholder copy standing in for a real review, so the card can be reviewed at the right length. Roughly two lines is typical.",
                author: "Example Customer",
                location: "Placeholder, BB8",
                rating: 5,
              },
              {
                quote:
                  "SPECIMEN TEXT — a shorter one, to check the card still bottoms out level with its neighbours in a grid.",
                author: "Example Customer",
                location: "Placeholder, BB8",
                rating: 5,
              },
              {
                quote:
                  "SPECIMEN TEXT — a four-star example, to check the empty star state is legible against the card. Long enough to wrap onto a third line and push the attribution down.",
                author: "Example Customer",
                location: "Placeholder, BB9",
                rating: 4,
              },
            ].map((testimonial, i) => (
              <TestimonialCard key={i} testimonial={testimonial} />
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="icons"
          title="Icons"
          intro="Drawn in-house. The live site pulls these from the Font Awesome CDN at runtime."
        >
          <Card>
            <div className="grid grid-cols-3 gap-6 sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries(Icons).map(([name, Icon]) => (
                <div key={name} className="text-center">
                  <div className="bg-limestone-100 text-ink-700 mx-auto flex h-14 w-14 items-center justify-center rounded-lg">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-ink-500 text-2xs mt-2 font-mono break-all">
                    {name.replace("Icon", "")}
                  </p>
                </div>
              ))}
            </div>
          </Card>
          <Note>
            24px grid, 1.75 stroke, round caps, currentColor — except the
            WhatsApp glyph, which is a filled brand mark and has to stay
            recognisable. Beyond removing a render-blocking third party, this
            fixes a live bug: the homepage chimney card uses{" "}
            <code className="font-mono text-xs">fa-chimney</code>, a Font
            Awesome <em>Pro</em> glyph, while the site loads the <em>Free</em>{" "}
            stylesheet — so that icon currently renders as nothing.
          </Note>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="furniture"
          title="Header & announcement bar"
          intro="Both carried forward from the live site, and both now wired into app/layout.tsx — the real ones are at the top of this page. This is the same components in a box, kept as a specimen you can look at without scrolling."
        >
          <div className="border-limestone-200 overflow-hidden rounded-xl border shadow-md">
            <AnnouncementBar />
            <SiteHeader />
            <div className="bg-limestone-100 text-ink-500 p-8 text-center text-sm">
              page content
            </div>
          </div>
          <Note>
            The bar keeps its sticky behaviour and both conversion links — it is
            the most-used element on the live site, and it is why the header can
            afford to drop the phone number below 1280px. The nav is down to
            seven items from the live site&rsquo;s eight: Home is gone (the logo
            is the home link) and Blog with it, Gallery is added, and
            &ldquo;Locations&rdquo; is now &ldquo;Areas Covered&rdquo;, so the
            label finally agrees with{" "}
            <code className="font-mono text-xs">/areas</code>. Below 1024px they
            collapse behind a menu button — eight items wrapping on a phone
            currently push the live hero off-screen.
          </Note>
        </Section>
      </main>
    </div>
  );
}
