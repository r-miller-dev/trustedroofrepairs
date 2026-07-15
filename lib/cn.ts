import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes so a caller's `className` reliably beats a component's
 * defaults (`twMerge` drops the losing side of a conflict rather than leaving
 * both classes in the string for source order to decide).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
