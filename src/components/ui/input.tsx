import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xl border border-uniclan-hairline bg-uniclan-ivory/50 px-4 py-2.5 text-sm text-uniclan-ink placeholder:text-uniclan-slate/60 transition-colors focus:border-uniclan-red focus:bg-white focus:outline-none focus:ring-2 focus:ring-uniclan-red/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => {
  return (
    <select
      className={cn(
        "flex h-12 w-full rounded-xl border border-uniclan-hairline bg-uniclan-ivory/50 px-4 py-2.5 text-sm text-uniclan-ink transition-colors focus:border-uniclan-red focus:bg-white focus:outline-none focus:ring-2 focus:ring-uniclan-red/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";
