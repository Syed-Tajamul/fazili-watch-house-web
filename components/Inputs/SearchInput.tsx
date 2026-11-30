"use client";

import React from "react";
import { Icon } from "@iconify/react";

import { Flex } from "@/components/general/BaseComponents";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";
import { cn } from "@/utils/helper";

export interface SearchInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch: (value: string) => void;
  defaultValue?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  onSearch,
  defaultValue = "",
  className,
  placeholder = "Search watches, brands, models...",
  ...props
}) => {
  const [value, setValue] = React.useState(defaultValue);
  const debounced = useDebouncedCallback(onSearch, 250);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setValue(next);
    debounced(next);
  };

  return (
    <Flex
      className={cn(
        "bg-surface-card border border-border-subtle rounded-[3px] px-3 py-2.5 gap-2 w-full sm:w-[260px] focus-within:outline-3 focus-within:outline-[#8c52df] focus-within:outline-offset-2",
        className
      )}
    >
      <Icon
        icon="bitcoin-icons:search-outline"
        width={18}
        height={18}
        className="text-olive shrink-0"
      />
      <input
        className="flex-1 min-w-0 bg-transparent text-xs text-ink placeholder:text-olive focus:outline-none"
        placeholder={placeholder}
        {...props}
        value={value}
        onChange={handleChange}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          className="text-olive hover:text-ink cursor-pointer"
          onClick={() => {
            setValue("");
            onSearch("");
          }}
        >
          <Icon icon="ic:round-clear" width={15} height={15} />
        </button>
      )}
    </Flex>
  );
};

export default SearchInput;
