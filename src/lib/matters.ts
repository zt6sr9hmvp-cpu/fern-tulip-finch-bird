import { z } from "zod";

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

export const COUNTRIES = [
  { id: "GB", label: "United Kingdom", currency: "gbp" },
  { id: "US", label: "United States", currency: "usd" },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];
export type DirectionId = (typeof DIRECTIONS)[number]["id"];
export type CountryId = (typeof COUNTRIES)[number]["id"];
export type MatterStatus = "pending_payment" | "active" | "closed";

export type Matter = {
  id: string;
  reference: string;
  businessName: string;
  size: SizeId;
  direction: DirectionId;
  issue: string;
  country: CountryId;
  status: MatterStatus;
  createdAt: string;
  updatedAt: string;
};

export const createMatterSchema = z.object({
  businessName: z.string().trim().min(1).max(200),
  size: z.enum(["sole", "small", "mid", "large"]),
  direction: z.enum(["we-approach", "they-approach"]),
  issue: z.string().trim().min(1).max(5000),
  country: z.enum(["GB", "US"]).default("GB"),
});

export type CreateMatterInput = z.input<typeof createMatterSchema>;

export function matterReference(id: string) {
  return `IL-${id.replace(/-/g, "").slice(0, 6).toUpperCase()}`;
}

export function sizeLabel(id: SizeId) {
  return SIZES.find((size) => size.id === id)?.label ?? id;
}

export function directionLabel(id: DirectionId) {
  return DIRECTIONS.find((direction) => direction.id === id)?.label ?? id;
}

export function statusLabel(status: MatterStatus) {
  return status === "pending_payment" ? "Awaiting payment" : status === "active" ? "Active" : "Closed";
}
