import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names conditionally and resolve Tailwind conflicts.
 * Example: cn("px-2", condition && "px-4") -> "px-4" when condition is true.
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}