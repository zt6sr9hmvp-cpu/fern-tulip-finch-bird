import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "min-h-11 w-full rounded-xs border border-line bg-elevated px-3 text-sm text-ink placeholder:text-muted",
        className,
      )}
      {...props}
    />
  );
}
