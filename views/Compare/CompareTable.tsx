"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Img } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import type { Watch } from "@/lib/store-data";
import { formatMoney } from "@/lib/store-data";
import { AppRoutes, buildRoute } from "@/routes/routes";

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
  return (
    <div className="overflow-x-auto bg-white border border-border-cream rounded-[5px] p-4 md:p-6">
      <table className="w-full border-collapse text-xs text-left">
        <thead>
          <tr>
            <th className="p-3 border-b border-border-cream text-olive uppercase text-[10px]">
              Specification
            </th>
            {watches.map((w) => (
              <th
                key={w.uuid}
                className="p-3 border-b border-border-cream min-w-[200px] align-top"
              >
                <button
                  type="button"
                  onClick={() => toggleCompare(w.uuid)}
                  className="text-[11px] text-olive hover:text-ink underline mb-2 cursor-pointer"
                >
                  Remove ×
                </button>
                <Link href={buildRoute(AppRoutes.Product, { id: w.uuid })}>
                  <div className="bg-surface-photo rounded p-4 mb-2 h-36 flex items-center justify-center">
                    <Img
                      src={w.image}
                      alt={w.name}
                      className="max-h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="font-mono text-[9px] text-olive uppercase">
                    {w.brand}
                  </div>
                  <div className="text-sm font-bold text-ink mt-0.5">
                    {w.name}
                  </div>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            ["Model", (w: (typeof watches)[number]) => w.model],
            [
              "Price (incl. GST)",
              (w: (typeof watches)[number]) => formatMoney(w.price),
            ],
            ["GST rate", (w: (typeof watches)[number]) => `${w.gstRate}%`],
            [
              "Availability",
              (w: (typeof watches)[number]) => (
                <Label variant={w.stock > 0 ? "success" : "error"}>
                  {w.stock > 0 ? "In stock" : "Sold out"}
                </Label>
              ),
            ],
            ["Display", (w: (typeof watches)[number]) => w.category],
            ["Movement", (w: (typeof watches)[number]) => w.movement],
            ["Strap", (w: (typeof watches)[number]) => w.strap],
            ["Colour", (w: (typeof watches)[number]) => w.color],
          ].map(([label, getter]) => (
            <tr key={String(label)}>
              <th className="p-3 border-b border-border-cream/70 text-olive font-medium">
                {label as string}
              </th>
              {watches.map((w) => (
                <td key={w.uuid} className="p-3 border-b border-border-cream/70">
                  {(getter as (x: typeof w) => React.ReactNode)(w)}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="p-3" />
            {watches.map((w) => (
              <td key={w.uuid} className="p-3">
                <Button
                  width="full"
                  size="small"
                  disabled={w.stock < 1}
                  onClick={async () => {
                    const added = await addToCart(w, 1);
                    if (added) setCartOpen(true);
                  }}
                >
                  Add to bag ↗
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
