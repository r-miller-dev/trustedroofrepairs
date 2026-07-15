import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "whatsapp" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold " +
  "transition-[background-color,box-shadow,transform] duration-150 ease-out-soft " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-60 " +
  // Icons are sized by the button, not by every call site.
  "[&>svg]:h-[1.15em] [&>svg]:w-[1.15em] [&>svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  /** The one blue CTA per view: "Get a Quote", form submits. */
  primary:
    "bg-brand-600 text-white shadow-sm hover:bg-brand-700 hover:shadow-md",
  /**
   * WhatsApp / call. Deliberately not WhatsApp's real #25d366 — that fails
   * contrast under white text at 1.98:1. This green holds it at 5.36:1 and still
   * reads as WhatsApp next to the glyph.
   */
  whatsapp:
    "bg-whatsapp text-white shadow-sm hover:bg-whatsapp-hover hover:shadow-md",
  /**
   * Tertiary. Quiet enough to sit next to a primary without competing.
   * brand-500 is the lightest step whose border clears WCAG 1.4.11's 3:1
   * non-text minimum against the limestone ground (3.47:1) — brand-200, the
   * obvious "quiet" choice, manages 1.34:1 and is effectively invisible.
   */
  ghost:
    "border border-brand-500 bg-transparent text-brand-800 hover:border-brand-600 hover:bg-brand-50",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-2 text-sm",
  // 44px min-height on md/lg: these are thumbed on a roof-shaped phone screen,
  // and they are the site's only conversion path.
  md: "min-h-11 px-5 py-2.5 text-base",
  lg: "min-h-13 px-6 py-3 text-lg",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Renders a <button>, a next/link, or a plain <a> depending on `href`:
 * internal paths get Link (client nav + prefetch), while tel:/https: — which is
 * most of this site's CTAs — get a plain anchor.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );

  if (rest.href === undefined) {
    const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button type="button" {...buttonProps} className={classes}>
        {children}
      </button>
    );
  }

  const { href, ...anchorProps } =
    rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...anchorProps} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} {...anchorProps} className={classes}>
      {children}
    </a>
  );
}
