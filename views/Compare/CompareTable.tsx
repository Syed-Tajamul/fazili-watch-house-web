"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Img } from "@/components/general/BaseComponents";
import type { Watch } from "@/lib/store-data";
import { formatMoney } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";
import { cn } from "@/utils/helper";

interface CompareTableProps {
  watches: Watch[];
  toggleCompare: (uuid: string) => void;
  addToCart: (watch: Watch, qty: number) => Promise<boolean> | void;
  setCartOpen: (open: boolean) => void;
}

export const CompareTable: React.FC<CompareTableProps> = ({
  watches,
  toggleCompare,
  addToCart,
  setCartOpen,
}) => {
  const rows: Array<{
    label: string;
    render: (w: Watch) => React.ReactNode;
  }> = [
    { label: "Brand", render: (w) => w.brand },
    { label: "Model", render: (w) => w.model },
    {
      label: "Price (incl. GST)",
      render: (w) => (
        <span className="inline-flex items-baseline gap-2 flex-wrap">
          <span>{formatMoney(w.price)}</span>
          {w.mrp > w.price && (
            <del className="text-[11px] text-olive">{formatMoney(w.mrp)}</del>
          )}
        </span>
      ),
    },
    { label: "GST rate", render: (w) => `${w.gstRate}%` },
    {
      label: "Availability",
      render: (w) => (
        <span className={w.stock > 0 ? "text-ink" : "text-status-error-text"}>
          {w.stock > 0 ? "In stock" : "Sold out"}
        </span>
      ),
    },
    { label: "Display", render: (w) => w.category },
    { label: "Colour", render: (w) => w.color },
    { label: "Movement", render: (w) => w.movement },
    { label: "Strap", render: (w) => w.strap },
  ];

  return (
    <div className="overflow-x-auto border border-border-cream bg-[#fafaf5]">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            <th className="w-[180px] sm:w-[220px] min-w-[150px] py-5 px-5 border-b border-r border-border-cream bg-[#f1f3ea] align-top text-xs font-semibold text-ink">
              The details
            </th>
            {watches.map((w) => (
              <th
                key={w.uuid}
                className="py-5 px-6 border-b border-r last:border-r-0 border-border-cream bg-[#fafaf5] min-w-[230px] align-top font-normal"
              >
                <div className="flex justify-end mb-3">
                  <button
                    type="button"
                    onClick={() => toggleCompare(w.uuid)}
                    className="text-[11px] font-medium text-ink hover:opacity-75 underline underline-offset-4 cursor-pointer"
                  >
                    Remove ×
                  </button>
                </div>

                <Link
                  href={buildRoute(AppRoutes.Product, { id: w.uuid })}
                  className="block group"
                >
                  <div className="p-2 mb-5 h-44 flex items-center justify-center">
                    <Img
                      src={w.image}
                      alt={w.name}
                      className="max-h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-olive">
                    {w.brand}
                  </div>
                  <div className="text-base sm:text-lg font-bold tracking-tight text-ink mt-1 leading-snug group-hover:underline">
                    {w.name}
                  </div>
                </Link>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, idx) => {
            const isShaded = idx % 2 === 1;
            return (
              <tr
                key={row.label}
                className={cn(isShaded ? "bg-[#f1f3ea]" : "bg-[#fafaf5]")}
              >
                <th className="py-5 px-5 border-b border-r border-border-cream text-xs font-semibold text-ink align-middle">
                  {row.label}
                </th>
                {watches.map((w) => (
                  <td
                    key={w.uuid}
                    className="py-5 px-6 border-b border-r last:border-r-0 border-border-cream text-xs text-ink align-middle"
                  >
                    {row.render(w)}
                  </td>
                ))}
              </tr>
            );
          })}

          <tr
            className={cn(
              rows.length % 2 === 1 ? "bg-[#f1f3ea]" : "bg-[#fafaf5]"
            )}
          >
            <td className="py-5 px-5 border-r border-border-cream" />
            {watches.map((w) => (
              <td
                key={w.uuid}
                className="py-5 px-6 border-r last:border-r-0 border-border-cream"
              >
                <Button
                  width="full"
                  size="small"
                  variant="lime"
                  disabled={w.stock < 1}
                  onClick={async () => {
                    const added = await addToCart(w, 1);
                    if (added) setCartOpen(true);
                  }}
                >
                  {w.stock < 1 ? "Out of stock" : "Add to bag ↗"}
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CompareTable;
