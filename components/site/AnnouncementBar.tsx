import { contact } from "@/lib/design-tokens";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/**
 * The persistent bar above the header, carried over from the live site, where it
 * is the most-used conversion element on the page. Sticky, so the phone number
 * never scrolls away.
 *
 * `.on-dark` switches the global focus ring to a light one — brand-600 is
 * invisible against brand-900.
 */
export function AnnouncementBar() {
  return (
    <div className="bg-brand-900 on-dark text-limestone-50 sticky top-0 z-50 shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-1 px-4 py-2 sm:flex-row sm:gap-6 sm:py-2.5">
        <p className="text-brand-200 text-xs sm:text-sm">
          Need help today? Reach out:
        </p>
        <div className="flex items-center gap-4 sm:gap-5">
          <a
            href={contact.phoneHref}
            data-track="call"
            className="hover:text-brand-200 inline-flex items-center gap-2 text-sm font-bold transition-colors sm:text-base"
          >
            <PhoneIcon className="h-4 w-4" />
            {contact.phoneDisplay}
          </a>
          <span aria-hidden="true" className="text-brand-700">
            |
          </span>
          <a
            href={contact.whatsappHref}
            data-track="whatsapp"
            className="text-whatsapp-bright inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-85 sm:text-base"
          >
            {/* WhatsApp's real brand green, which only clears contrast (5.22:1)
                because it sits on brand-900. As a button fill it would not. */}
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}
