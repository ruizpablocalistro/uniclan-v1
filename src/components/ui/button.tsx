import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-uniclan-red focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        cta: "bg-uniclan-yellow text-uniclan-ink hover:bg-uniclan-yellow-bright shadow-[0_10px_24px_-8px_rgba(247,181,0,0.55)] font-bold",
        primary:
          "bg-uniclan-red text-white hover:bg-uniclan-red-dark shadow-[0_10px_24px_-8px_rgba(200,16,46,0.45)]",
        whatsapp:
          "bg-uniclan-whatsapp text-white hover:bg-[#166534] shadow-[0_10px_24px_-8px_rgba(21,128,61,0.4)]",
        outline:
          "border border-uniclan-hairline bg-white text-uniclan-ink hover:border-uniclan-red/40 hover:bg-uniclan-red-tint/50",
        ghost: "text-uniclan-ink hover:bg-uniclan-ivory",
        white:
          "bg-white text-uniclan-red-dark hover:bg-uniclan-ivory shadow-soft font-bold",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs rounded-lg",
        lg: "h-13 px-7 py-3.5 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
