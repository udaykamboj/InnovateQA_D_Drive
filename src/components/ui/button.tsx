import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-display",
  {
    variants: {
      variant: {
        default: "rounded-full bg-white text-slate-950 hover:bg-white/90",
        destructive: "rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10",
        secondary: "rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "rounded-full hover:bg-accent/10 hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Light theme variants
        primaryLight: "rounded-full bg-primary text-primary-foreground hover:bg-primary/90",
        outlineLight: "rounded-full border border-primary/20 bg-transparent text-primary hover:bg-primary/10",
        secondaryLight: "rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghostLight: "rounded-full hover:bg-primary/10 text-foreground",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-4",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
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
  withGradientBorder?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, withGradientBorder = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    
    if (withGradientBorder) {
      return (
        <div className="inline-flex rounded-full p-[1px] bg-gradient-to-b from-white/30 to-white/10">
          <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
        </div>
      );
    }
    
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
