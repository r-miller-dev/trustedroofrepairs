"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { contact } from "@/lib/design-tokens";
import { Button } from "@/components/ui/Button";
import { SendIcon } from "@/components/ui/icons";

/**
 * The quote-request form.
 *
 * Submits over fetch to Web3Forms — a swap from the live site's Netlify Forms,
 * which is why this had to be rebuilt rather than migrated. Web3Forms routes a
 * submission to whichever inbox its access key is registered under; that must be
 * the same address as `contact.email` so form leads and direct emails land
 * together. The key is public by design (it ships in the client bundle), so it
 * lives in `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` rather than being hardcoded.
 *
 * On success the router navigates to /thank-you, which is where the
 * `generate_lead` conversion fires (see components/analytics/LeadConversion).
 * The `form_submit` event is not fired here: the site-wide submit listener in
 * Analytics already catches the native submit event, exactly as the old
 * `analytics.js` did, so firing it here too would double-count.
 */

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
const ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Dropdown options. Kept in step with the real service list rather than
 * hand-typed, so a service can never be offered on the form that the site does
 * not otherwise sell — plus a catch-all, because a homeowner often does not know
 * which category their problem is.
 */
const SERVICE_OPTIONS = [
  { value: "gutters", label: "Gutter cleaning or repair" },
  { value: "broken-tiles", label: "Slipped or broken tiles" },
  { value: "roof-leaks", label: "A small roof leak" },
  { value: "chimney-repairs", label: "Chimney or flashing repair" },
  { value: "health-checks", label: "General roof health check" },
  { value: "other", label: "Something else / not sure yet" },
] as const;

type FieldName = "name" | "phone" | "email" | "postcode" | "service" | "message";

const INITIAL: Record<FieldName, string> = {
  name: "",
  phone: "",
  email: "",
  postcode: "",
  service: "",
  message: "",
};

/** At least seven digits after stripping formatting — loose on purpose: a
 *  rejected real number costs a lead, and Web3Forms/the human reading it can
 *  cope with the rest. */
const PHONE_RE = /\d[\d\s()+-]{5,}\d/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Record<FieldName, string>) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.phone.trim()) {
    errors.phone = "We need a phone number to call you back.";
  } else if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone = "That doesn't look like a phone number.";
  }
  // Email is optional — phone is the primary channel — but must be valid if given.
  if (values.email.trim() && !EMAIL_RE.test(values.email.trim())) {
    errors.email = "That doesn't look like an email address.";
  }
  if (!values.postcode.trim()) {
    errors.postcode = "An address or postcode helps us find you.";
  }
  if (!values.service) errors.service = "Please pick what you need help with.";
  return errors;
}

type Status = "idle" | "submitting" | "error";

export function ContactForm() {
  const router = useRouter();
  const formId = useId();
  const [values, setValues] = useState<Record<FieldName, string>>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Web3Forms honeypot. A real user never sees or fills this; a bot fills
  // everything, so a truthy value means "silently drop".
  const botcheck = useRef<HTMLInputElement>(null);

  const fieldId = (name: FieldName) => `${formId}-${name}`;
  const errorId = (name: FieldName) => `${formId}-${name}-error`;

  function update(name: FieldName, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    // Clear a field's error as soon as the user starts correcting it.
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (botcheck.current?.checked) return;

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError(null);
      // Move focus to the first field with a problem.
      const first = (Object.keys(nextErrors) as FieldName[])[0];
      document.getElementById(fieldId(first))?.focus();
      return;
    }

    if (!ACCESS_KEY) {
      setStatus("error");
      setSubmitError(
        "The form isn't fully set up yet. Please call or WhatsApp us in the meantime — we'll get straight back to you.",
      );
      return;
    }

    setStatus("submitting");
    setSubmitError(null);

    const serviceLabel =
      SERVICE_OPTIONS.find((o) => o.value === values.service)?.label ??
      values.service;

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New quote request — ${serviceLabel}`,
          from_name: "Trusted Roof Repairs website",
          name: values.name,
          phone: values.phone,
          email: values.email || "(not provided)",
          address_postcode: values.postcode,
          service: serviceLabel,
          message: values.message || "(no message)",
          // So a reply from the inbox goes to the customer, when they gave one.
          ...(values.email ? { replyto: values.email } : {}),
        }),
      });
      const data = (await res.json()) as { success?: boolean };

      if (res.ok && data.success) {
        // generate_lead fires on the destination route, matching the old flow.
        router.push("/thank-you");
        return;
      }
      throw new Error("Web3Forms rejected the submission");
    } catch {
      setStatus("error");
      setSubmitError(
        "Sorry — something went wrong sending your message. Please try again, or call or WhatsApp us directly.",
      );
    }
  }

  const submitting = status === "submitting";

  return (
    <form
      name="quote-request"
      id="quote-request-form"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      {/* Honeypot — visually and from assistive tech, hidden. */}
      <input
        ref={botcheck}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {submitError && (
        <p
          role="alert"
          className="border-danger-600/30 bg-brick-50 text-brick-600 rounded-lg border px-4 py-3 text-sm font-medium"
        >
          {submitError}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={fieldId("name")}
          label="Your name"
          required
          error={errors.name}
          errorId={errorId("name")}
        >
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={inputClass(!!errors.name)}
          />
        </Field>

        <Field
          id={fieldId("phone")}
          label="Phone number"
          required
          error={errors.phone}
          errorId={errorId("phone")}
        >
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            className={inputClass(!!errors.phone)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={fieldId("email")}
          label="Email"
          hint="Optional"
          error={errors.email}
          errorId={errorId("email")}
        >
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={inputClass(!!errors.email)}
          />
        </Field>

        <Field
          id={fieldId("postcode")}
          label="Address / postcode"
          required
          error={errors.postcode}
          errorId={errorId("postcode")}
        >
          <input
            id={fieldId("postcode")}
            name="postcode"
            type="text"
            autoComplete="postal-code"
            placeholder="e.g. BB8 9AA"
            value={values.postcode}
            onChange={(e) => update("postcode", e.target.value)}
            aria-invalid={!!errors.postcode}
            aria-describedby={errors.postcode ? errorId("postcode") : undefined}
            className={inputClass(!!errors.postcode)}
          />
        </Field>
      </div>

      <Field
        id={fieldId("service")}
        label="Which service do you need?"
        required
        error={errors.service}
        errorId={errorId("service")}
      >
        <select
          id={fieldId("service")}
          name="service"
          value={values.service}
          onChange={(e) => update("service", e.target.value)}
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? errorId("service") : undefined}
          className={cn(inputClass(!!errors.service), "appearance-none pr-10")}
        >
          <option value="" disabled>
            Select an option…
          </option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={fieldId("message")}
        label="Brief details of the problem"
        hint="Optional"
      >
        <textarea
          id={fieldId("message")}
          name="message"
          rows={4}
          placeholder="e.g. There's a slipped tile above the back bedroom, or the front gutter overflows when it rains."
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={cn(inputClass(false), "resize-y")}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        fullWidth
        disabled={submitting}
        aria-busy={submitting}
      >
        {submitting ? "Sending…" : "Send my request"}
        {!submitting && <SendIcon />}
      </Button>

      <p className="text-ink-500 text-center text-sm">
        Prefer to talk? Call{" "}
        <a
          href={contact.phoneHref}
          data-track="call"
          className="text-brand-700 font-semibold hover:underline"
        >
          {contact.phoneDisplay}
        </a>{" "}
        or{" "}
        <a
          href={contact.whatsappHref}
          data-track="whatsapp"
          className="text-brand-700 font-semibold hover:underline"
        >
          WhatsApp us
        </a>
        . We never share your details or send spam.
      </p>
    </form>
  );
}

const inputClass = (invalid: boolean) =>
  cn(
    "border-limestone-300 text-ink-900 placeholder:text-ink-300 w-full rounded-lg border bg-white px-4 py-3 text-base shadow-xs transition-colors outline-none",
    "focus-visible:border-brand-600 focus-visible:ring-brand-600/20 focus-visible:ring-2",
    invalid && "border-danger-600 focus-visible:border-danger-600",
  );

function Field({
  id,
  label,
  required,
  hint,
  error,
  errorId,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  errorId?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-ink-900 mb-1.5 flex items-baseline justify-between gap-2 text-sm font-semibold"
      >
        <span>
          {label}
          {required && (
            <span className="text-danger-600" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </span>
        {hint && <span className="text-ink-500 text-xs font-normal">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className="text-brick-600 mt-1.5 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
