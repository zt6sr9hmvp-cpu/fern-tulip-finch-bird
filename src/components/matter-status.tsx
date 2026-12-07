import { statusLabel, type MatterStatus } from "@/lib/matters";

export function MatterStatusBadge({ status }: { status: MatterStatus }) {
  return (
    <span
      className={
        status === "active"
          ? "border border-hold px-2 py-0.5 text-xs text-hold"
          : "border border-line px-2 py-0.5 text-xs text-muted"
      }
    >
      {statusLabel(status)}
    </span>
  );
}
