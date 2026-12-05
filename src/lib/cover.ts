import { useSyncExternalStore } from "react";

export const OPENING_FEE = 0;

export const SIZES = [
  { id: "sole", label: "Sole" },
  { id: "small", label: "Small · under 50 people" },
  { id: "mid", label: "Mid · 50 to 249" },
  { id: "large", label: "Large · 250 and over" },
] as const;

export const DIRECTIONS = [
  { id: "we-approach", label: "We approach the business" },
  { id: "they-approach", label: "The business approaches us" },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];
export type DirectionId = (typeof DIRECTIONS)[number]["id"];

export type Cover = {
  business: string;
  size: SizeId;
  direction: DirectionId;
  issue: string;
  fee: 0;
  takenAt: string;
  reference: string;
};

const KEY = "intercity-cover";

let cacheRaw: string | null = null;
let cacheValue: Cover | null = null;
const listeners = new Set<() => void>();

function parse(raw: string | null): Cover | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Cover;
    if (!value.business || !value.reference) return null;
    return value;
  } catch {
    return null;
  }
}

export function readCover(): Cover | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEY);
  if (raw === cacheRaw) return cacheValue;
  cacheRaw = raw;
  cacheValue = parse(raw);
  return cacheValue;
}

function write(next: Cover | null) {
  if (next) localStorage.setItem(KEY, JSON.stringify(next));
  else localStorage.removeItem(KEY);
  cacheRaw = localStorage.getItem(KEY);
  cacheValue = next;
  listeners.forEach((listener) => listener());
}

export function takeCover(input: Omit<Cover, "fee" | "takenAt" | "reference">) {
  const reference = `IL-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const next: Cover = {
    ...input,
    fee: 0,
    takenAt: new Date().toISOString(),
    reference,
  };
  write(next);
  return next;
}

export function closeCover() {
  write(null);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCover() {
  return useSyncExternalStore(subscribe, readCover, () => null);
}

export function sizeLabel(id: SizeId) {
  return SIZES.find((size) => size.id === id)?.label ?? id;
}

export function directionLabel(id: DirectionId) {
  return DIRECTIONS.find((direction) => direction.id === id)?.label ?? id;
}
