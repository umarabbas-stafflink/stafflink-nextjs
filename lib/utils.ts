import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names with Tailwind-aware deduplication.
 * Use in components when migrating from Vite (e.g. with CVA).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
