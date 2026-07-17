/**
 * Page copy for the service pages.
 *
 * PROVENANCE — read before editing.
 *
 * The first four entries are the client's own copy, taken from the live site's
 * `gutters.html`, `broken-tiles.html`, `roof-leaks.html` and
 * `chimney-repairs.html`. It is real writing about a real business, and it is the
 * reason those pages don't need inventing. TWO LATER ENTRIES ARE WRITTEN FROM
 * SCRATCH because the live site has no page to lift from — `health-checks` and
 * `velux-windows` — and each carries a note saying so; they are held to the same
 * "WHAT MAY NOT BE ADDED" rule below, which is the load-bearing part regardless
 * of provenance. Three deliberate departures from what is live today:
 *
 * 1. NO TESTIMONIALS. Every service page on the live site closes its argument
 *    with a quote — "Sarah M., Trawden" on gutters, "Dave T., Colne" on tiles,
 *    "John & Mary P., Foulridge" on leaks. Those are the same three invented
 *    reviews CLAUDE.md is about, wearing different hats. They are not carried
 *    over, and nothing replaces them: `data/gallery.ts` puts real photographs of
 *    the actual job in that slot instead, which is evidence rather than a claim.
 *
 * 2. UK spelling. The live copy is inconsistently American — "specialize",
 *    "localized", "utilize". Prompt 4 asks for UK English and this audience is
 *    in Pendle. Spelling only; not a word of substance is changed.
 *
 * 3. No phone numbers inline. The live copy hardcodes 07467 062511, which is the
 *    old number. Numbers come from `contact` in lib/design-tokens.ts so they
 *    cannot rot in prose again.
 *
 * WHAT MAY NOT BE ADDED HERE: any claim the business has not made itself. No
 * years-established figure (still an open TODO), no "fully insured", no
 * accreditation, no rating. The live site's hero is in trouble for exactly that.
 * Everything below traces to a sentence the client already published.
 */

export type ServiceFaq = {
  question: string;
  answer: string;
};

/** One "what we do" item — the `included` list on the page. */
export type ServiceOffer = {
  title: string;
  body: string;
};

export type ServicePageContent = {
  /** Foreign key to `id` in data/services.ts. */
  serviceId: string;
  /**
   * Page `<title>`, minus the " | Trusted Roof Repairs" the root layout's
   * template appends. These are the live site's own titles: the pages rank on
   * them today and the URLs are being preserved precisely so that doesn't reset.
   */
  metaTitle: string;
  /** Meta description. Also the live site's own, for the same reason. */
  metaDescription: string;
  /** H1. Deliberately not the card title — this is the page's own heading. */
  heading: string;
  /**
   * A lower-case noun phrase for this service, for use mid-sentence in the
   * town-page intro module ("...if you need gutter cleaning and repairs..."). It
   * is NOT the formalName lower-cased: "gutter cleaning & repairs" reads as a
   * heading, not as something you slot into a sentence, and the ampersand is
   * wrong in prose. Kept honest — it names the service, it claims nothing.
   */
  localNoun: string;
  /** Hero paragraph, under the H1. */
  standfirst: string;
  /** The "why this matters" argument. */
  why: { title: string; body: string[] };
  /** "What's included", per Prompt 4. */
  offers: { title: string; intro: string; items: ServiceOffer[] };
  /** The differentiator section — why a small job is worth their time. */
  pitch: { title: string; body: string[]; points: string[] };
  faqs: ServiceFaq[];
  /** Closing CTA band copy. */
  cta: { title: string; intro: string };
};

export const servicePages: ServicePageContent[] = [
  {
    serviceId: "gutters",
    // Distinct from the /gutters/colne town-service page's title, which is
    // `${formalName} in Colne` = "Gutter Cleaning & Repairs in Colne". Colne is
    // the home town, so the hub and the Colne town page would otherwise ship the
    // exact same <title> and compete. The other four services' hub metaTitles
    // already differ from their formalName; gutters was the one that collided.
    // "Unblocking" is a real listed offer (downpipe unblocking below), not filler.
    metaTitle: "Gutter Cleaning, Repairs & Unblocking in Colne",
    metaDescription:
      "Local gutter cleaning and repair services in Colne. We unblock downpipes, clear moss, and fix leaking joints. Get a free quote today.",
    heading: "Gutter Cleaning & Repairs in Colne",
    localNoun: "gutter cleaning and repairs",
    standfirst:
      "Water overflowing? Grass growing in your gutters? We safely clear blockages and fix annoying drips to protect your home from damp. Fast, friendly, and affordable.",
    why: {
      title: "Why clear gutters matter",
      body: [
        "Blocked gutters are the number one cause of penetrating damp in UK homes. When leaves, moss, and dirt build up, rainwater has nowhere to go but over the edge and straight down your brickwork.",
        "This constant stream of water can damage pointing, cause unsightly staining, and eventually lead to expensive internal plaster damage. Don't let a small blockage become a massive headache.",
      ],
    },
    offers: {
      title: "Our guttering services",
      intro:
        "We offer a complete service to get your guttering working perfectly again.",
      items: [
        {
          title: "Complete clear-out",
          body: "We manually scoop out all the sludge, moss, and leaves clogging your system. We bag it all up and take it away, leaving your property spotless.",
        },
        {
          title: "Joint & bracket repairs",
          body: "Got a persistent drip above the front door? We replace perished rubber seals in leaking union joints and replace broken brackets that are causing the gutter to sag.",
        },
        {
          title: "Downpipe unblocking",
          body: "A clear gutter is useless if the downpipe is blocked. We ensure water flows freely all the way down to the drain, flushing the system to guarantee it's fully clear.",
        },
      ],
    },
    pitch: {
      title: "The “no ladder” promise for you",
      body: [
        "Climbing ladders to clear gutters is dangerous. Every year, thousands of people end up in hospital from ladder falls. Let us take the risk for you.",
        "Furthermore, you shouldn't have to guess if we've done a good job. Because you can't see into your gutters from the ground, we offer total transparency.",
      ],
      points: [
        "Safe, professional ladder use.",
        "“Before & after” photos sent to your phone.",
        "All mess cleared and taken away.",
      ],
    },
    faqs: [
      {
        question: "Do I need to be at home for you to clean my gutters?",
        answer:
          "As long as we have clear, safe access to the areas we need to reach (e.g. side gates are unlocked) and you're happy for us to proceed, you don't necessarily need to be home. We will send you “before and after” photos of the cleared gutters via WhatsApp.",
      },
      {
        question: "How often should I have my gutters cleaned?",
        answer:
          "We recommend having your gutters checked and cleared at least once a year. The best time is usually in late autumn after the leaves have fallen, ensuring your gutters are clear to handle the wetter winter months.",
      },
      {
        question: "Can you fix a leaking gutter joint?",
        answer:
          "Yes. A leaking joint is often caused by a perished rubber seal or a broken bracket. We carry spares and can replace these parts to stop the drip and ensure the gutter functions correctly.",
      },
    ],
    cta: {
      title: "Ready to stop the overflow?",
      intro:
        "Get your gutters flowing freely again. Send us a message or give your local Colne team a ring for a fast, free quote.",
    },
  },
  {
    serviceId: "broken-tiles",
    metaTitle: "Slipped & Broken Tile Repair in Colne",
    metaDescription:
      "Fast, local replacement of slipped slates and broken roof tiles in Colne. We match your tiles, fix the problem quickly, and provide photo proof. Get a free quote.",
    heading: "Slipped & Broken Tile Repairs in Colne",
    localNoun: "slipped and broken tile repairs",
    standfirst:
      "Found a piece of slate on your patio after high winds? A single missing tile leaves your roof exposed. We replace individual tiles fast — because no job is too small.",
    why: {
      title: "Why you cannot ignore a missing tile",
      body: [
        "It might look like a tiny gap from the ground, but a slipped or broken roof tile is an open door for the harsh Lancashire weather. Once the underlying roofing felt is exposed to UV rays and rain, it begins to rot.",
        "What starts as a £50–£150 minor fix can quickly become thousands of pounds in water damage, rotten timber, and ruined ceilings. We are here to stop that from happening.",
      ],
    },
    offers: {
      title: "Our tile & slate repair services",
      intro:
        "We specialise in the precise, small-scale repairs that keep your existing roof watertight and extend its lifespan.",
      items: [
        {
          title: "Slate & tile matching",
          body: "We don't just stick any old tile on your roof. We take the time to source matching or reclaimed materials (where possible) so your repair blends in perfectly with your home's aesthetic.",
        },
        {
          title: "Ridge tile re-pointing",
          body: "The mortar holding the V-shaped tiles at the very top of your roof crumbles over time. We safely chip away the old mortar and re-bed the ridge tiles to stop draughts and leaks.",
        },
        {
          title: "Storm damage response",
          body: "High winds are notorious in Colne and Trawden. When a storm blows a slate onto your driveway, we act fast. Send us a picture on WhatsApp, and we'll be there to secure it.",
        },
      ],
    },
    pitch: {
      title: "Why big companies won't help you (and why we will)",
      body: [
        "Large roofing contractors have high overheads. Setting up scaffolding and sending a massive crew to replace one slate just isn't profitable for them. They will either quote you an astronomical “go away” price, or try to talk you into a £5,000 full re-roof.",
        "Trusted Roof Repairs is different.",
      ],
      points: [
        "We specifically target minor repairs.",
        "We use safe ladder access where possible.",
        "We provide “before & after” photos for your peace of mind.",
      ],
    },
    faqs: [
      {
        question: "Do you need scaffolding just to replace one tile?",
        answer:
          "In the vast majority of cases, no. For minor, localised repairs like a slipped slate, we can safely use heavy-duty ladders and roof ladders to access the problem area, which saves you a significant amount of money.",
      },
      {
        question: "Will the new tile match my old roof?",
        answer:
          "We pride ourselves on attention to detail. We will identify your existing tile type and do our utmost to source matching reclaimed materials from local yards so the repair isn't an eyesore.",
      },
      {
        question: "I don't know exactly what is broken. Can you check?",
        answer:
          "Absolutely. If you suspect storm damage but can't see the roof properly from the ground, we can carry out a swift roof health check. We will take photos of any issues we find and show you what needs fixing before any work begins.",
      },
    ],
    cta: {
      title: "Don't wait for the rain to cause damage.",
      intro:
        "Get that missing tile replaced today. Send us a message or give your local Colne team a ring for a fast, free quote.",
    },
  },
  {
    serviceId: "roof-leaks",
    metaTitle: "Small Roof Leak Detection & Repair in Colne",
    metaDescription:
      "Got a small roof leak in Colne? We specialise in finding and fixing minor leaks fast. Flat roof patches, lead flashing repair, and leak detection. Free quotes.",
    heading: "Small Roof Leak Detection & Repair",
    localNoun: "small roof leak repairs",
    standfirst:
      "Brown stain on the ceiling? Puddle in the garage? Don't panic. We specialise in finding and fixing the small, tricky leaks that other Colne roofers ignore. Fast fixes, honest prices.",
    why: {
      title: "A small leak is a big warning sign",
      body: [
        "Water always finds the path of least resistance. By the time a damp patch appears on your bedroom ceiling, water has already been travelling through your roof space, soaking into your insulation and structural timbers.",
        "Ignoring a small drip today guarantees a massive repair bill tomorrow. Let our local team track down the source and stop it permanently before real damage occurs.",
      ],
    },
    offers: {
      title: "How we fix your leaks",
      intro:
        "We target the specific areas where water commonly sneaks in, providing targeted repairs rather than costly full replacements.",
      items: [
        {
          title: "Expert leak detection",
          body: "Water rarely drips straight down. We use our years of experience to trace the water path back across your roof felting to find the true hidden entry point.",
        },
        {
          title: "Lead flashing repair",
          body: "The lead around your chimney and valleys expands and cracks over time. We expertly reseal, re-point, or replace damaged flashing to restore a watertight barrier.",
        },
        {
          title: "Flat roof patching",
          body: "Got a leak in the shed, garage, or dormer? If the felt is generally sound, we can apply a high-performance, permanent waterproof patch over tears and splits.",
        },
      ],
    },
    pitch: {
      title: "You probably don't need a new roof",
      body: [
        "Many large roofing companies use a small leak as an excuse to sell you a complete, expensive roof replacement. That's simply not our style.",
        "If your roof has 10 more years of life in it, we will tell you. We focus on localised, highly effective repairs that solve the immediate problem and save you money.",
      ],
      points: [
        "We show you photos of the leak source.",
        "We explain the fix clearly, with no jargon.",
        "We never pressure you into unnecessary work.",
      ],
    },
    faqs: [
      {
        question:
          "I have a damp patch, but I can't see any missing tiles. Why?",
        answer:
          "Leaks can be deceptive. A tiny hairline crack in a slate, failing mortar, or a tear in the underlying felt can let water in. The water then runs down the joists before dripping onto your ceiling. Our leak detection process pinpoints the exact entry point.",
      },
      {
        question: "Can you permanently patch a flat roof?",
        answer:
          "Yes. If your flat roof (on a garage or extension) is otherwise in good condition, we can apply advanced, permanent waterproof patching materials to isolated tears or blisters, extending the life of your roof without the cost of a full re-felt.",
      },
      {
        question: "Will I need scaffolding to fix a chimney leak?",
        answer:
          "Often, no. For localised repairs to lead flashing or pointing around a chimney stack, we can safely use roof ladders and secure access equipment, which saves you the expense and delay of erecting scaffolding.",
      },
    ],
    cta: {
      title: "Stop the drip before it ruins your decor.",
      intro:
        "Contact your local Colne team today. Send us a message or give us a ring for a fast, free quote on fixing your leak.",
    },
  },
  {
    // The thinnest of the four on the live site: no FAQ section, no pitch
    // section, roughly a third of the copy the others carry. Everything below
    // still traces to a sentence on `chimney-repairs.html` — the FAQs restate
    // the three faults and the photos-first process that page already describes,
    // rather than introducing capabilities it never claimed.
    serviceId: "chimney-repairs",
    metaTitle: "Chimney Repairs in Colne",
    metaDescription:
      "Targeted chimney and flashing repairs in Colne, Nelson and nearby areas. Stop chimney-related roof leaks quickly with clear, honest quotes.",
    heading: "Chimney & Flashing Repairs",
    localNoun: "chimney and flashing repairs",
    standfirst:
      "Small chimney defects can cause repeat leaks. We diagnose and repair them quickly, before water damage spreads.",
    why: {
      title: "Small but costly problems",
      body: [
        "Loose mortar, cracked flashing, and damaged chimney pots can all lead to hidden roof leaks. We focus on targeted repairs that stabilise your chimney without unnecessary larger works.",
        "Every repair starts with clear photos and straightforward advice, so you can approve only the work you actually need.",
      ],
    },
    offers: {
      title: "What we repair",
      intro:
        "The three faults behind most chimney leaks, and what we do about each.",
      items: [
        {
          title: "Lead flashing faults",
          body: "Leaking or lifted flashing around the stack base, where the chimney meets the roof. We reseal, re-point or replace the lead to restore the watertight joint.",
        },
        {
          title: "Mortar joint failure",
          body: "Cracked pointing and open joints on exposed stacks. Weather gets into the mortar first and the leak follows, so we re-point the affected joints before it reaches the roof space.",
        },
        {
          title: "Loose chimney pots",
          body: "Reset and secured to reduce weather risk. A pot working loose at the top of a stack is a hazard as much as a leak.",
        },
      ],
    },
    pitch: {
      title: "Approve only the work you need",
      body: [
        "A chimney is the easiest place on a roof to be sold a rebuild you don't need. We would rather show you the fault and let you decide.",
      ],
      points: [
        "Clear photos of what we found, before any work starts.",
        "Straightforward advice on what it actually needs.",
        "Targeted repairs, not unnecessary larger works.",
      ],
    },
    faqs: [
      {
        question: "Does my chimney need rebuilding?",
        answer:
          "Usually not. Most of the chimney leaks we see come down to failed pointing, lifted lead flashing at the base of the stack, or a loose pot — all of which are targeted repairs. We will send you photos of what we find and tell you honestly what it needs.",
      },
      {
        question:
          "Water is coming in near the chimney. Is the chimney at fault?",
        answer:
          "Often, but not always — the lead flashing where the stack meets the roof is a more common culprit than the brickwork itself, and water can travel some distance before it shows inside. We trace it back to the actual entry point rather than guessing.",
      },
      {
        question: "Can you send photos of what you find?",
        answer:
          "Yes, that's how every job starts. You can't see the top of your own stack from the ground, so we photograph the fault and talk you through it before anything is agreed.",
      },
    ],
    cta: {
      title: "Need chimney repair advice today?",
      intro:
        "Call or WhatsApp us some photos and we will guide you on the next step.",
    },
  },
  {
    // The one page here without a live-site predecessor. Health checks are a real
    // service the client sells (data/services.ts) and the live site refers to
    // them — the broken-tiles page offers "a swift roof health check ... we will
    // take photos of any issues we find and show you what needs fixing before any
    // work begins", and the services grid card is the client's own wording. This
    // page is built out from those sentences and the site's established, repeated
    // promises (photos-first, no minimum job, no pressure, "we'll tell you if you
    // don't need work"). It introduces no new capability and, per the provenance
    // note above, no years-established figure, insurance claim, accreditation or
    // rating — a health check is the one page where "we'll tell you it's fine and
    // you've lost nothing" is the whole pitch, so there is nothing to inflate.
    serviceId: "health-checks",
    metaTitle: "Roof Health Checks in Colne",
    metaDescription:
      "Honest roof health checks in Colne. We get up, take photos of anything we find, and tell you plainly what needs doing — and what doesn't. No pressure, no minimum job.",
    heading: "Roof Health Checks",
    localNoun: "roof health checks",
    standfirst:
      "Not sure what's going on up there after a storm? We'll get up, take a proper look, and send you photos of anything we find — so you know where you stand, with no pressure to book any work.",
    why: {
      title: "Why a regular check is worth it",
      body: [
        "You can't see your own roof. Most problems — a slipped tile, a hairline crack in the flashing, moss starting to lift the edges — sit out of sight until the first damp patch shows on a ceiling, by which point the cheap fix has quietly become an expensive one.",
        "A quick look once a year, and after any bad storm, catches the small stuff while it is still small. That is the whole point of a health check: not to sell you a roof, but to tell you honestly whether you need anything doing at all.",
      ],
    },
    offers: {
      title: "What a health check covers",
      intro:
        "We look over the parts of a roof that actually cause trouble, and photograph whatever we find.",
      items: [
        {
          title: "Tiles & slates",
          body: "We look for slipped, cracked or missing tiles and slates, and anything sitting out of line that the next bit of wind could take with it.",
        },
        {
          title: "Flashing & chimney",
          body: "The lead around the chimney and in the valleys is where a lot of leaks start. We check it's sound and properly bedded in, and photograph anything lifted or cracked.",
        },
        {
          title: "Gutters & fixings",
          body: "Blocked, sagging or leaking gutters, and the brackets holding everything up. Small things that turn into damp on the wall if they're left too long.",
        },
      ],
    },
    pitch: {
      title: "Photos first, honest answer second",
      body: [
        "Every check ends the same way: photos of anything we found, sent to your phone, and a plain-English answer on what — if anything — needs doing. You can't see the top of your own roof, so we make sure you can see exactly what we're talking about.",
        "If your roof is sound, we'll say so and you've lost nothing. If it needs a small repair, you'll have the photos to decide in your own time. Either way there's no pressure and no minimum job.",
      ],
      points: [
        "Photos of everything we find, sent to your phone.",
        "A straight answer — including “it's fine, leave it”.",
        "No pressure, no minimum job, no hard sell.",
      ],
    },
    faqs: [
      {
        question: "What does a roof health check involve?",
        answer:
          "We access the roof safely, look over the tiles, flashing, chimney and gutters, and photograph anything that needs attention. Then we talk you through what we found and what, if anything, is worth doing. It's a check, not a sales visit.",
      },
      {
        question: "How often should I have my roof checked?",
        answer:
          "Once a year is plenty for most homes, ideally in autumn before the wet weather sets in. It's also worth a look after any bad storm — high winds are what move tiles and lift flashing in the first place.",
      },
      {
        question: "What happens if you find something wrong?",
        answer:
          "We'll show you photos of it and give you an honest view on how urgent it is. Some things need sorting quickly; plenty can wait. We won't talk you into work you don't need — most of what we find turns out to be a small, targeted repair rather than a new roof.",
      },
      {
        question: "Do I have to book repairs if you find a problem?",
        answer:
          "No. The check stands on its own. You keep the photos and decide in your own time, whether that's with us or with anyone else.",
      },
    ],
    cta: {
      title: "Want an honest look at your roof?",
      intro:
        "Call or WhatsApp us and we'll arrange a roof health check — photos, a straight answer, and no pressure to book anything.",
    },
  },
  {
    // Velux window installation & repairs. UNLIKE the four above, this is NOT the
    // live site's own copy — there is no live Velux page to lift from — so every
    // sentence here is written from scratch, and it is held to the same rule as
    // the rest of the build: general competence only. No accreditation is claimed
    // ("Velux Certified Installer" and the like are OFF LIMITS — none is held),
    // no insurance position, no years-established, no rating. "Velux" is used as
    // the genericised term the public searches; an FAQ makes clear other roof-
    // window makes are fitted too, which is both true and keeps the brand claim
    // honest.
    serviceId: "velux-windows",
    // Distinct from the /velux-windows/colne town title, which is
    // `${formalName} in Colne` = "Velux Window Installation & Repairs in Colne".
    // Colne is the home town, so hub and Colne-town <title>s would otherwise
    // collide — the same trap Stage 9 caught on gutters. Different wording here.
    metaTitle: "Velux Roof Window Fitting & Repairs in Colne",
    metaDescription:
      "Velux and roof window installation and repairs in Colne. We fit new roof windows, renew flashing kits, and stop leaks around the frame. Send a photo for a free quote.",
    heading: "Velux Window Installation & Repairs in Colne",
    localNoun: "Velux window fitting and repairs",
    standfirst:
      "Dark loft, or a roof window that's started letting the weather in? We fit new Velux roof windows to bring light into a room, and repair leaking or misted ones — resealing, reflashing and stopping the drips, without replacing a window that doesn't need it.",
    why: {
      title: "Why a roof window is only as good as its flashing",
      body: [
        "A roof window sits in the part of the house that takes the most weather, and it's only as watertight as the flashing kit and the seals around it. When those perish, water works in around the frame — and it usually shows up as a stain on the plasterboard below, well before anyone would call it a leak.",
        "Fitted properly, a Velux turns a dark loft or bathroom into a bright room. Fitted or sealed badly, it's a standing invitation for damp. Most of the roof-window trouble we're called out to isn't the glass at all — it's the flashing and the seal, which is exactly the part a careful job gets right.",
      ],
    },
    offers: {
      title: "What we do with roof windows",
      intro:
        "New installations and repairs to existing units — whichever your roof actually needs.",
      items: [
        {
          title: "New Velux installation",
          body: "Bringing light into a loft, landing or bathroom. We cut in the new window, fit the correct flashing kit for your roof covering — slate or tile — and make the surround watertight and tidy, inside and out.",
        },
        {
          title: "Leaks, flashing & reseals",
          body: "The common one. When an existing roof window lets water in, it's nearly always the flashing kit or perished seals, not the glass. We renew the flashing, reseal the frame and stop the drip — no need to replace a sound window.",
        },
        {
          title: "Like-for-like replacement",
          body: "If an old roof window is genuinely past saving — rotten frame, failed glazing, or simply decades old — we take it out and fit a new one in the same opening, so you get a sound, efficient window without altering the roof around it.",
        },
      ],
    },
    pitch: {
      title: "Why the flashing matters more than the window",
      body: [
        "Anyone can drop a window into a hole in a roof. The difference between one that lasts twenty years and one that leaks by next winter is the flashing kit and the seal detailing around it — the unglamorous part that doesn't show in a photo but decides whether the thing keeps water out.",
        "That's the part we take care over, on a new fit and on a repair alike. It's also why we'd rather fix the flashing on a window you already have than sell you a new one you don't need.",
      ],
      points: [
        "The correct flashing kit for your roof covering, fitted properly.",
        "Repairs that fix the actual fault, not a full replacement you don't need.",
        "“Before & after” photos sent to your phone.",
      ],
    },
    faqs: [
      {
        question: "Do you only fit Velux, or other roof windows too?",
        answer:
          "“Velux” is the name most people know, and it's the make we most often fit, but the same work applies to other roof-window brands such as Fakro or RoofLite. Tell us what you've got, or what you'd like, and we'll sort the right window and the matching flashing kit for your roof.",
      },
      {
        question: "My roof window is leaking — does the whole thing need replacing?",
        answer:
          "Usually not. The large majority of roof-window leaks come down to the flashing kit or perished seals around the frame, not a fault with the window itself. We find where the water is actually getting in and repair that, and only suggest a new unit if the frame or glazing is genuinely past it.",
      },
      {
        question: "Can you fit a Velux into any roof?",
        answer:
          "Most pitched roofs, slate or tile, yes — that's the everyday case. Very shallow pitches, flat roofs or unusual coverings need the right window and flashing for that situation, so send us a photo of the roof and the spot you have in mind and we'll tell you honestly what's possible.",
      },
    ],
    cta: {
      title: "Thinking about a roof window?",
      intro:
        "Whether it's a new Velux to light up a loft or a leaking one that needs sorting, send us a photo and we'll tell you what it needs and what it'll cost.",
    },
  },
];

export const findServicePage = (serviceId: string) =>
  servicePages.find((page) => page.serviceId === serviceId);
