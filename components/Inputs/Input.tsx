"use client";

import React from "react";
import { Icon } from "@iconify/react";

import { Flex, FlexColumn, Span } from "@/components/general/BaseComponents";
import { cn } from "@/utils/helper";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}

const Input: React.FC<InputProps> = ({
  label,
  error = "",
  type,
  icon = "",
  inputRef,
  className,
  id,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = React.useState(false);

  return (
    <FlexColumn className="gap-1.5 w-full mb-4">
      {label && (
        <label htmlFor={id} className="text-[11px] font-semibold text-ink">
          {label}
        </label>
      )}
      <Flex
        className={cn(
          "w-full border border-border-input bg-surface-card rounded-[3px] px-3 py-2.5 gap-2 focus-within:outline-3 focus-within:outline-[#8c52df] focus-within:outline-offset-2",
          error && "border-status-error-text",
          className
        )}
      >
        {icon && (
          <Icon icon={icon} className="text-olive shrink-0" width={16} height={16} />
        )}
        <input
          id={id}
          ref={inputRef}
          aria-label={props["aria-label"] ?? label ?? props.placeholder}
          {...props}
          type={
            type === "password"
              ? isPasswordVisible
                ? "text"
                : "password"
              : type
          }
          className="min-w-0 w-full bg-transparent text-sm text-ink placeholder:text-olive focus:outline-none"
        />
        {type === "password" && (
          <button
            type="button"
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            className="cursor-pointer shrink-0 text-olive"
            onClick={() => setIsPasswordVisible((v) => !v)}
          >
            <Icon
              icon={
                isPasswordVisible ? "ph:eye-duotone" : "ion:eye-off-outline"
              }
              width={16}
              height={16}
            />
          </button>
        )}
      </Flex>
      {error && (
        <Span className="text-xs text-status-error-text">{error}</Span>
      )}
    </FlexColumn>
  );
};

export default Input;
