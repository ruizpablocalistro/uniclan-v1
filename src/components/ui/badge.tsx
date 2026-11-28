import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        institutional:
          "bg-uniclan-red-tint text-uniclan-red border border-uniclan-red/15",
        yellow:
          "bg-uniclan-yellow/20 text-uniclan-ink border border-uniclan-yellow/40",
        emerald:
          "bg-emerald-50 text-emerald-800 border border-emerald-200",
        subtle:
          "bg-uniclan-ivory text-uniclan-slate border border-uniclan-hairline",
        dark: "bg-white/15 text-white border border-white/25 backdrop-blur-sm",
      },
    },
    defaultVariants: {
      variant: "institutional",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
