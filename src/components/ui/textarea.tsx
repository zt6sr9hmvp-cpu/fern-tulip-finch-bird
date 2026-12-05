import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-xs border border-line bg-elevated px-3 py-3 text-sm text-ink placeholder:text-muted",
        className,
      )}
      {...props}
    />
  );
}
