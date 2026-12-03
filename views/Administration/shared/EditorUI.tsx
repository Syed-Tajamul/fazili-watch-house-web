"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

import { cn } from "@/utils/helper";

export const editorInputCls =
  "w-full text-xs border border-[#E6E4DD] focus:border-[#1C1C1A] rounded-[6px] px-3 py-2.5 bg-white text-[#1C1C1A] placeholder:text-[#A3A69C] outline-none transition-colors";

export const editorLabelCls =
  "block font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[#72776B] mb-1.5";

interface EditorHeaderBarProps {
  sectionBreadcrumb: string;
  modeLabel: string;
  title: string;
  isActive: boolean;
  onBack: () => void;
  previewHref?: string;
  isSaving: boolean;
  saveLabel: string;
}

export const EditorHeaderBar: React.FC<EditorHeaderBarProps> = ({
  sectionBreadcrumb,
  modeLabel,
  title,
  isActive,
  onBack,
  previewHref,
  isSaving,
  saveLabel,
}) => (
  <header className="sticky top-0 z-20 -mx-5 md:-mx-9 -mt-5 md:-mt-9 px-5 md:px-9 py-4 mb-7 bg-[#FAF9F5]/95 backdrop-blur-xs border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap">
    <div className="min-w-0">
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
        <button
          type="button"
          onClick={onBack}
          className="hover:text-[#1C1C1A] cursor-pointer transition-colors"
        >
          {sectionBreadcrumb}
        </button>
        <span>/</span>
        <span className="text-[#1C1C1A] font-semibold">{modeLabel}</span>
      </div>
      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1C1C1A] mt-0.5 truncate">
        {title}
      </h1>
    </div>

    <div className="flex items-center gap-2.5 flex-wrap">
      <span
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[10px] font-semibold tracking-[0.12em] uppercase border",
          isActive
            ? "bg-[#EAF3DF] border-[#C8DFAD] text-[#4C6B28]"
            : "bg-[#FDF3E1] border-[#EBD4AA] text-[#8A5A12]"
        )}
      >
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            isActive ? "bg-[#648239]" : "bg-[#C7831D]"
          )}
        />
        {isActive ? "Active" : "Draft"}
      </span>

      <button
        type="button"
        onClick={onBack}
        className="px-4 py-2 rounded-[6px] border border-[#D6DACB] bg-white hover:bg-[#F4F3EC] text-xs font-medium text-[#1C1C1A] cursor-pointer transition-colors"
      >
        ← Back
      </button>

      {previewHref && (
        <Link
          href={previewHref}
          target="_blank"
          className="px-3.5 py-2 rounded-[6px] border border-[#D6DACB] bg-white hover:bg-[#F4F3EC] text-xs font-medium text-[#1C1C1A] transition-colors"
        >
          View ↗
        </Link>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="px-5 py-2.5 rounded-[6px] bg-[#1C1C1A] hover:bg-[#31352C] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors disabled:opacity-60"
      >
        {isSaving && (
          <Icon icon="mdi:loading" className="w-4 h-4 animate-spin" />
        )}
        <span>{saveLabel}</span>
      </button>
    </div>
  </header>
);

interface EditorCardProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
  children: React.ReactNode;
}

export const EditorCard: React.FC<EditorCardProps> = ({
  eyebrow,
  title,
  subtitle,
  compact = false,
  children,
}) => (
  <section className="bg-white border border-[#E6E4DD] rounded-[10px] overflow-hidden">
    <div
      className={cn(
        "border-b border-[#E6E4DD] flex items-center justify-between gap-4 flex-wrap",
        compact ? "px-5 py-4" : "px-6 py-4"
      )}
    >
      <div>
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#72776B]">
          {eyebrow}
        </div>
        <h2
          className={cn(
            "font-bold text-[#1C1C1A] mt-0.5",
            compact ? "text-sm" : "text-base"
          )}
        >
          {title}
        </h2>
      </div>
      {subtitle && <p className="text-xs text-[#72776B]">{subtitle}</p>}
    </div>
    <div className={compact ? "p-5" : "p-6"}>{children}</div>
  </section>
);

interface EditorToggleRowProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description: string;
}

export const EditorToggleRow: React.FC<EditorToggleRowProps> = ({
  checked,
  onChange,
  label,
  description,
}) => (
  <div className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
    <div>
      <div className="text-xs font-semibold text-[#1C1C1A]">{label}</div>
      <div className="text-[11px] text-[#72776B] mt-0.5">{description}</div>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200",
        checked ? "bg-[#1C1C1A]" : "bg-[#D6DACB]"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  </div>
);
