import type React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/helper";

const labelVariants = cva(
  "inline-flex items-center justify-center font-semibold tracking-[0.06em]",
  {
    variants: {
      variant: {
        edit: "bg-cream text-ink px-2 py-1 text-[9px] uppercase rounded-none",
        sale: "bg-lime text-ink px-2 py-1 text-[9px] uppercase rounded-none",
        success:
          "bg-status-success-bg text-status-success-text px-2.5 py-1 text-[10px] rounded-full",
        warning:
          "bg-status-warning-bg text-status-warning-text px-2.5 py-1 text-[10px] rounded-full",
        error:
          "bg-status-error-bg text-status-error-text px-2.5 py-1 text-[10px] rounded-full",
        neutral:
          "bg-surface-warm text-olive px-2.5 py-1 text-[10px] rounded-full",
      },
    },
    defaultVariants: {
      variant: "success",
    },
  }
);

export interface LabelProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof labelVariants> {}

const Label: React.FC<LabelProps> = ({
  className,
  variant,
  children,
  ...props
}) => {
  return (
    <span className={cn(labelVariants({ variant, className }))} {...props}>
      {children}
    </span>
  );
};

export default Label;
