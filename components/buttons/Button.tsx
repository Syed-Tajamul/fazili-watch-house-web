"use client";

import type React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Icon } from "@iconify/react";

import { cn } from "@/utils/helper";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 font-bold rounded-[3px] border transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-3 focus-visible:outline-[#8c52df] focus-visible:outline-offset-4",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-white border-ink hover:bg-ink-hover hover:-translate-y-0.5",
        lime: "bg-lime text-ink border-lime hover:bg-lime-hover hover:-translate-y-0.5",
        outline:
          "bg-transparent text-ink border-border-strong hover:bg-surface-warm",
        light:
          "bg-white text-ink border-white hover:bg-cream hover:-translate-y-0.5",
        text_link:
          "bg-transparent text-current border-0 border-b border-current rounded-none px-0 py-0 pb-1 min-h-0 font-medium hover:opacity-80",
      },
      size: {
        default: "min-h-[46px] px-6 py-3.5 text-xs",
        small: "min-h-[36px] px-4 py-2 text-[11px]",
      },
      width: {
        auto: "w-auto",
        full: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      width: "auto",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  className,
  variant = "primary",
  size = "default",
  width = "auto",
  disabled,
  loading,
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size, width, className }))}
    >
      {children}
      {loading && (
        <Icon icon="mdi:loading" className="w-4 h-4 animate-spin shrink-0" />
      )}
    </button>
  );
};

export default Button;
