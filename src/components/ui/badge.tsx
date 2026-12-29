import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 font-label text-label-sm uppercase transition-colors duration-invert-hover focus:outline-none focus:ring-2 focus:ring-ring",
  {
    variants: {
      variant: {
        default:
          "border-surface-inverted bg-surface-inverted text-on-surface-inverted",
        secondary:
          "border-outline bg-surface-container-high text-on-surface-variant",
        outline:
          "border-outline-variant bg-surface-container text-on-surface",
        mono: "rounded-sm border-outline-variant bg-surface-container-high px-2.5 py-0.5 font-mono text-mono-sm normal-case text-on-surface-variant",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
