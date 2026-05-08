import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const safeText = (val: string | undefined | null): string => {
  return (val ?? "").toLowerCase()
}
