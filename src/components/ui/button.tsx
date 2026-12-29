import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded font-label text-label-lg transition-colors duration-invert-hover ease-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-surface-inverted text-on-surface-inverted border border-surface-inverted hover:bg-surface hover:text-on-surface",
        inverted:
          "bg-surface text-on-surface border border-surface hover:bg-surface-inverted hover:text-on-surface-inverted",
        outline:
          "border border-outline-variant bg-surface text-on-surface hover:bg-surface-inverted hover:text-on-surface-inverted hover:border-surface-inverted",
        secondary:
          "bg-surface-container-high text-on-surface border border-outline hover:border-outline-variant hover:bg-outline",
        ghost:
          "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
        link: "text-on-surface underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-gutter-lg py-gutter-sm",
        sm: "h-9 rounded-sm px-gutter-md text-mono-sm",
        lg: "h-12 rounded px-gutter-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
