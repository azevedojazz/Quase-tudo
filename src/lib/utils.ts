import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);
}

export function buildStorageFilePath(userId: string, filename: string) {
  const extension = filename.includes(".")
    ? filename.split(".").pop()?.toLowerCase()
    : "jpg";
  const baseName = filename.replace(/\.[^/.]+$/, "");

  return `${userId}/${Date.now()}-${slugify(baseName)}.${extension || "jpg"}`;
}

export function resolveSafeReturnTo(
  value: string | undefined,
  fallback: string,
) {
  if (!value) {
    return fallback;
  }

  if (!value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }

  return value;
}
