# Stage 6 — Contact form & analytics

The contact slice of Prompt 6: `/contact`, a `/thank-you` route, and the GA4
event-tracking port that the whole site had been missing since Stage 1. `/about`,
`/faq` and `/reviews` are the rest of Prompt 6's nav group and still 404 —
expected, and still correctly absent from the sitemap.

This is the first stage to add a **client-submitted form** and the first to wire
**analytics**, so most of the file count below is infrastructure other prompts
inherit, not contact-page furniture.

## Where things live

| File                                        | What                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------- |
| `app/(marketing)/contact/page.tsx`          | The page. Server component: metadata, JSON-LD, layout.               |
| `components/contact/ContactForm.tsx`        | The form. Client: validation, Web3Forms `fetch`, error state.        |
| `app/(marketing)/thank-you/page.tsx`        | Post-submit confirmation. `noindex`. Where `generate_lead` fires.    |
| `lib/analytics.ts`                          | `GA4_ID`, `trackEvent`, the `window.gtag` typing.                    |
| `components/analytics/Analytics.tsx`        | Site-wide. Loads gtag; delegates every tracked interaction.          |
| `components/analytics/LeadConversion.tsx`   | Fires the lead conversion on `/thank-you`.                           |
| `app/layout.tsx`                            | Mounts `<Analytics/>` once, below the footer.                        |
| `lib/design-tokens.ts`                      | `contact.email` / `contact.emailHref` added.                         |
| `.env.example`                              | Documents `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.                         |

## This is a real swap, not a migration

The live site posted the form to **Netlify Forms**, which did a full-page POST
that landed the browser on `/thank-you.html`, where `analytics.js` fired
`generate_lead` off a hard `location.pathname === '/thank-you.html'` check. None
of that survives the move to Next — there is no Netlify, and the form submits over
`fetch`. The brief was explicit that lead tracking must not silently break in the
switch, so the equivalence was rebuilt deliberately, piece by piece:

| Old (Netlify, MPA) | New (Web3Forms, SPA) |
| --- | --- |
| `<form data-netlify>` full POST | `fetch` to `api.web3forms.com`, `preventDefault` |
| Browser navigates to `/thank-you.html` | `router.push('/thank-you')` on success |
| `generate_lead` fired by path check | `<LeadConversion/>` fires it on the route mounting |
| `form_submit` from the global submit listener | **same global listener, unchanged** — see gotcha |

**Success state: a real `/thank-you` route, not an in-page panel.** Both were
offered; the client chose the route, which stays closest to the old behaviour and
keeps the conversion tied to a URL. It is `noindex,follow` — not decoration.
Indexing it would let it be reached *without submitting*, firing `generate_lead`
on organic hits and inflating the lead count. The live site set the same header.

## The analytics port

`lib/analytics.ts` and `Analytics.tsx` reproduce **`reference/analytics.js`'s
event vocabulary verbatim** onto property `G-WYY6T9CCRT` — the existing property
already has reports and a `generate_lead` conversion built on these exact names,
so nothing was redesigned:

> `contact` (method: phone/whatsapp), `click_call`, `click_whatsapp`,
> `click_email`, `click_cta`, `click_outbound`, `form_submit`, `scroll_depth`
> (50/90), `generate_lead`, `lead_submitted_confirmation`, `page_view`.

Click and submit tracking is **document-level delegation**, so every CTA on every
route is covered without opting in — the site's existing `data-track="call"` /
`data-track="whatsapp"` anchors are caught by the `href` checks exactly as they
were on the live site.

**The one deliberate departure — and why it isn't a redesign.** The old code
assumed an MPA: a full load per navigation re-ran gtag and reset the
once-per-page scroll flags for free. This build is an SPA. So the listener effect
is keyed on `pathname`: on each client-side navigation it re-sends `page_view`
and re-arms the scroll flags. Without that, the MPA→SPA switch would silently
under-count both — which is the precise failure the brief warned against. The
event logic inside is untouched; only the plumbing that a page load used to
provide is now explicit.

- `strategy="afterInteractive"` on both gtag scripts — Next's documented tier for
  analytics/tag managers.
- The initial `page_view` is left to gtag's own `config` call; the `pathname`
  effect skips its first run (`initialised` ref) so the landing page isn't
  double-counted.

## Two facts this page commits to — both verified true

Everything on a contact page is a claim about how to reach a real business, so
each was pinned before it shipped:

- **Phone: `07486 534895`** for click-to-call and WhatsApp, from the `contact`
  token. The live copy's `07467 062511` is the **old number** and is retired
  (Stage 4 already found it hardcoded six times per service page). Confirmed
  correct.
- **Email: `info@trustedroofrepairscolne.co.uk`.** Old domain, but the client
  **confirmed it is live and receiving mail (2026-07-16)** before it went onto the
  page as a `mailto:` and into the `LocalBusiness` JSON-LD. It is now
  `contact.email`, so the header/footer can reuse one source later. **This must
  also be the inbox the Web3Forms key is registered under**, or form leads and
  direct emails diverge.

## The blocker this page had to clear

`CLAUDE.md`: no `Review` / `AggregateRating` JSON-LD while the homepage
testimonials are placeholder. A contact page's `LocalBusiness` node is the
obvious place a star rating creeps in. It carries **only** name, phone, the
confirmed email, address, geo and opening hours — no rating, no reviews.
**Verified 0 `aggregateRating` and 0 `Review` in the rendered `/contact` HTML.**

## Gotchas

- **`form_submit` is NOT fired in the submit handler.** Calling `preventDefault`
  does not stop the native `submit` event from bubbling to the document, where the
  global `Analytics` listener already catches it — exactly as on the live site.
  Firing it again in the handler would double-count. Left to the listener.
- **`generate_lead` parity.** `<LeadConversion/>` fires once per mount (`fired`
  ref guards React's dev double-invoke). A refresh of `/thank-you` fires it again
  — which *matches* the old per-load behaviour and is contained by the `noindex`.
- **The key is not hardcoded.** `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, read in the
  client bundle (Web3Forms keys are public by design, so this exposes nothing that
  the network tab wouldn't). Unset → the form validates and shows a "call or
  WhatsApp us" fallback instead of a dead submit.
- **Honeypot** is a `hidden`, `tabIndex={-1}`, `aria-hidden` `botcheck` checkbox;
  a truthy value drops the submit silently.
- **Validation is deliberately loose.** Phone required, email *optional* (phone is
  the channel a roofer works from — the live form made email optional too), and
  the phone regex only wants ~7 digits. A rejected real number costs a lead; the
  human reading the inbox can cope with formatting.
- **The service dropdown reads the real service ids**, not a hand-typed list, so
  the form can never offer something the site doesn't otherwise sell, plus a
  "not sure yet" catch-all.
- **Sitemap:** `/contact` added (`0.8`); `/thank-you` deliberately omitted —
  a `noindex` URL in the sitemap is a mixed signal.

## Pending on the client (not blocking)

1. **Register the Web3Forms key** under `info@trustedroofrepairscolne.co.uk` and
   put it in `.env.local`. In hand.
2. **Verify GA4 DebugView** once the key is in — submit a test lead and confirm
   `form_submit` then `generate_lead` land on the property before this replaces
   the live form.

## Still 404 after this stage

`/about`, `/faq`, `/reviews` — the remainder of Prompt 6's nav group. Correctly
absent from the sitemap until each is built. `/reviews` in particular is gated on
the same thing as the whole review question: real, attributable testimonials to
replace the three placeholders in `data/reviews.ts`.
