"use client";

import React from "react";
import { cn } from "@/lib/utils";

export function usePagination<T>(items: T[], pageSize = 10) {
  const [page, setPage] = React.useState(1);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);

  React.useEffect(() => {
    if (page !== safePage) {
      setPage(safePage);
    }
  }, [page, safePage]);

  const paginatedItems = React.useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  const resetPage = React.useCallback(() => setPage(1), []);

  return {
    page: safePage,
    setPage,
    resetPage,
    totalPages,
    totalItems,
    pageSize,
    paginatedItems,
  };
}

export interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize?: number;
  onPageChange: (page: number) => void;
  className?: string;
}

function getPageNumbers(current: number, total: number): Array<number | "..."> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: Array<number | "..."> = [1];
  if (current > 3) pages.push("...");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

export const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  totalItems,
  pageSize = 10,
  onPageChange,
  className,
}) => {
  if (totalItems === 0) return null;

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalItems);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 pt-5 mt-2 border-t border-border-cream flex-wrap",
        className
      )}
    >
      <span className="font-mono text-[11px] text-olive">
        Showing {startItem}–{endItem} of {totalItems}
      </span>

      {totalPages > 1 && (
        <nav aria-label="Table pagination" className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="px-3 py-1.5 rounded-[4px] border border-border-cream bg-white hover:bg-surface-photo text-[11px] font-medium text-ink disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            ← Prev
          </button>

          {pageNumbers.map((item, idx) =>
            item === "..." ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-2 text-xs text-olive select-none"
              >
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-current={item === page ? "page" : undefined}
                onClick={() => onPageChange(item)}
                className={cn(
                  "min-w-[30px] h-[30px] px-2 rounded-[4px] border text-[11px] font-mono cursor-pointer transition-colors",
                  item === page
                    ? "bg-ink text-white border-ink font-semibold"
                    : "bg-white text-ink border-border-cream hover:bg-surface-photo"
                )}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="px-3 py-1.5 rounded-[4px] border border-border-cream bg-white hover:bg-surface-photo text-[11px] font-medium text-ink disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            Next →
          </button>
        </nav>
      )}
    </div>
  );
};

export default Pagination;
