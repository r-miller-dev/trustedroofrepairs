/**
 * Owned icon set.
 *
 * The live site pulls these from the Font Awesome 6 CDN at runtime, which costs
 * a render-blocking request to a third party and silently broke at least one
 * icon: the chimney card uses `fa-chimney`, a Font Awesome *Pro* glyph, while
 * the site loads the *Free* stylesheet — so it renders as nothing. These are
 * drawn in-house instead, so they ship as markup and cannot 404.
 *
 * House style: 24x24 grid, stroke-based, 1.75 stroke, round caps and joins,
 * `currentColor`. Size them with utilities (`className="h-6 w-6"`).
 * WhatsAppIcon is the deliberate exception — it is a filled brand glyph and
 * must stay recognisable.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.5 3h2.2a1.2 1.2 0 0 1 1.15.86l1 3.4a1.2 1.2 0 0 1-.35 1.25L9.2 9.9a12.5 12.5 0 0 0 4.9 4.9l1.39-1.3a1.2 1.2 0 0 1 1.25-.35l3.4 1a1.2 1.2 0 0 1 .86 1.15v2.2a3.5 3.5 0 0 1-3.5 3.5A14.5 14.5 0 0 1 3 6.5 3.5 3.5 0 0 1 6.5 3Z" />
    </Icon>
  );
}

/** Filled brand glyph (simple-icons, CC0). Do not restyle to match the set. */
export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.488" />
    </svg>
  );
}

/** Gutter cleaning & repairs — a trough draining. */
export function GutterIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 5v4.5a3.5 3.5 0 0 0 3.5 3.5h11a3.5 3.5 0 0 0 3.5-3.5V5" />
      <path d="M8 16.5v2M12 17v2.5M16 16.5v2" />
    </Icon>
  );
}

/** Slipped & broken tiles — a cracked slate. */
export function TileIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 3l-2.5 6 3.5 2.5-2 9.5" />
    </Icon>
  );
}

/** Small roof leak repairs — a drop forming on a ceiling. */
export function LeakIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 4.5h16" />
      <path d="M12 4.5v2.5" />
      <path d="M12 10s3.5 4.2 3.5 6.7a3.5 3.5 0 0 1-7 0C8.5 14.2 12 10 12 10z" />
    </Icon>
  );
}

/** Chimney & flashing repairs — stack, pot, brick courses. */
export function ChimneyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 20V7.5h10V20" />
      <path d="M9.5 7.5V4.5h5v3" />
      <path d="M7 11.5h10M7 15.5h10" />
      <path d="M3.5 20h17" />
    </Icon>
  );
}

/** General roof health checks — a magnifier over a roof pitch. */
export function HealthCheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10.5" cy="10.5" r="6.75" />
      <path d="M15.4 15.4 21 21" />
      <path d="M7.3 11.8 10.5 8.9l3.2 2.9" />
    </Icon>
  );
}

/** Velux / roof windows — a pitched roof with an inset window and glazing bar. */
export function VeluxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v9.5h13V10" />
      <rect x="9" y="12.5" width="6" height="7" rx="0.5" />
      <path d="M9 16h6" />
    </Icon>
  );
}

/** Operated cherry picker hire — a truck with a boom and basket raised. */
export function CherryPickerIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 18h9" />
      <circle cx="5" cy="19.5" r="1.5" />
      <circle cx="9.5" cy="19.5" r="1.5" />
      <path d="M2 18v-3.5h6.5L11 18" />
      <path d="M6.5 14.5 13 6" />
      <path d="M11.5 4.5h5v3h-5z" />
    </Icon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m4.5 12.5 4.5 4.5L19.5 6.5" />
    </Icon>
  );
}

/** Email — an envelope. */
export function EnvelopeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 5.5L20 7" />
    </Icon>
  );
}

/** Form submit — a paper plane. */
export function SendIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20.5 3.5 9.5 14.5" />
      <path d="M20.5 3.5 13.5 21l-4-7.5L2 9.5l18.5-6Z" />
    </Icon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21.5s7-5.9 7-11.5a7 7 0 1 0-14 0c0 5.6 7 11.5 7 11.5Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

/** Filled — ratings read as solid shapes, not outlines. */
export function StarIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 3.2l2.6 5.3 5.8.85-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.85z" />
    </svg>
  );
}
