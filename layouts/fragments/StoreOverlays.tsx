"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@iconify/react";

import Button from "@/components/buttons/Button";
import { Div, Flex, FlexColumn, Img } from "@/components/general/BaseComponents";
import SearchInput from "@/components/Inputs/SearchInput";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatMoney, STORE_CONFIG } from "@/lib/store-data";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes, buildRoute } from "@/routes/routes";

const StoreOverlays: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    products,
    cart,
    compare,
    authUser,
    totals,
    cartOpen,
    searchOpen,
    finderOpen,
    toastMessage,
    setCartOpen,
    setSearchOpen,
    setFinderOpen,
    updateCartQty,
    removeFromCart,
    toggleCompare,
    clearCompare,
  } = useStore();

  const [query, setQuery] = React.useState("");
  const [finderStyle, setFinderStyle] = React.useState<string | null>(null);
  const [finderBudget, setFinderBudget] = React.useState<number | null>(null);

  const searchResults = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 5);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, query]);

  const finderMatches = React.useMemo(() => {
    if (!finderStyle || !finderBudget) return [];
    return products
      .filter(
        (p) =>
          p.category.toLowerCase().includes(finderStyle.toLowerCase()) &&
          p.price <= finderBudget
      )
      .slice(0, 3);
  }, [products, finderStyle, finderBudget]);

  const compareProducts = products.filter((p) => compare.includes(p.uuid));
  const hideTray =
    !compareProducts.length ||
    pathname.startsWith("/compare") ||
    pathname.startsWith("/admin");

  const shippingRemaining = Math.max(
    0,
    STORE_CONFIG.shippingThreshold - totals.subtotal
  );
  const shippingPct = Math.min(
    100,
    Math.round((totals.subtotal / STORE_CONFIG.shippingThreshold) * 100)
  );

  return (
    <>
      {/* Quick Search Modal */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Search watches</DialogTitle>
            <DialogDescription>
              Search our watch collection by name, brand, or model.
            </DialogDescription>
          </DialogHeader>
          <SearchInput
            className="w-full sm:w-full"
            placeholder="Type watch name or model..."
            onSearch={setQuery}
          />
          <Div className="divide-y divide-border-cream max-h-[340px] overflow-y-auto">
            {searchResults.length === 0 ? (
              <p className="text-xs text-olive py-6 text-center">
                No matching watches found.
              </p>
            ) : (
              searchResults.map((item) => (
                <Link
                  key={item.uuid}
                  href={buildRoute(AppRoutes.Product, { id: item.uuid })}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3.5 py-2.5 hover:bg-surface-warm/60 px-2 rounded"
                >
                  <Img
                    src={item.image}
                    alt={item.name}
                    className="w-11 h-12 object-contain mix-blend-multiply bg-surface-photo p-1 rounded"
                  />
                  <Div className="min-w-0 flex-1">
                    <strong className="text-xs font-semibold block truncate">
                      {item.name}
                    </strong>
                    <small className="text-[11px] text-olive block">
                      {item.brand} · {formatMoney(item.price)}
                    </small>
                  </Div>
                  <span className="text-xs text-ink">↗</span>
                </Link>
              ))
            )}
          </Div>
        </DialogContent>
      </Dialog>

      {/* Cart Drawer */}
      <Dialog open={cartOpen} onOpenChange={setCartOpen}>
        <DialogContent drawer>
          <DialogHeader>
            <DialogTitle>Your bag</DialogTitle>
            <DialogDescription>
              {!authUser
                ? "Sign in to load and manage your shopping bag."
                : cart.length
                  ? "Ready for checkout."
                  : "Your bag is currently empty."}
            </DialogDescription>
          </DialogHeader>

          <Div className="bg-[#e9efdd] p-3.5 rounded-[3px] text-[11px] text-ink mt-2">
            {shippingRemaining > 0
              ? `Add ${formatMoney(shippingRemaining)} more for free shipping.`
              : "You've unlocked free shipping."}
            <Div className="h-1 bg-[#d4ddc1] mt-2 overflow-hidden">
              <div
                className="h-full bg-[#728c36] transition-all"
                style={{ width: `${shippingPct}%` }}
              />
            </Div>
          </Div>

          <Div className="flex-1 overflow-y-auto divide-y divide-border-cream my-3">
            {!authUser ? (
              <FlexColumn className="py-12 items-center text-center gap-3">
                <p className="text-xs text-olive">
                  Sign in with your customer account to view your saved bag.
                </p>
                <Button
                  size="small"
                  variant="lime"
                  onClick={() => {
                    setCartOpen(false);
                    router.push(AppRoutes.Account);
                  }}
                >
                  Sign in ↗
                </Button>
              </FlexColumn>
            ) : cart.length === 0 ? (
              <FlexColumn className="py-12 items-center text-center gap-3">
                <p className="text-xs text-olive">
                  No watches in your bag yet.
                </p>
                <Button
                  size="small"
                  onClick={() => {
                    setCartOpen(false);
                    router.push(AppRoutes.Shop);
                  }}
                >
                  Explore all watches ↗
                </Button>
              </FlexColumn>
            ) : (
              cart.map((line) => (
                <div
                  key={line.cartItemId}
                  className="grid grid-cols-[72px_1fr_28px] gap-3.5 py-4 items-start"
                >
                  <Img
                    src={line.image}
                    alt={line.name}
                    className="w-[72px] h-[88px] object-contain bg-surface-photo p-2 mix-blend-multiply rounded"
                  />
                  <Div>
                    <div className="font-mono text-[9px] uppercase text-olive">
                      {line.brand}
                    </div>
                    <h3 className="text-xs font-semibold text-ink mt-0.5">
                      {line.name}
                    </h3>
                    <div className="text-xs font-bold mt-1">
                      {formatMoney(line.lineTotal)}
                    </div>
                    <Flex className="gap-3 mt-2.5 text-[11px]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateCartQty(line.cartItemId, line.qty - 1)
                        }
                        className="w-6 h-6 border border-border-subtle flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span>{line.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateCartQty(line.cartItemId, line.qty + 1)
                        }
                        className="w-6 h-6 border border-border-subtle flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </Flex>
                  </Div>
                  <button
                    type="button"
                    aria-label={`Remove ${line.name}`}
                    onClick={() => removeFromCart(line.cartItemId)}
                    className="text-olive hover:text-status-error-text cursor-pointer"
                  >
                    <Icon icon="lucide:trash-2" width={15} height={15} />
                  </button>
                </div>
              ))
            )}
          </Div>

          {cart.length > 0 && (
            <Div className="border-t border-border-cream pt-4">
              <Flex className="justify-between text-base font-bold mb-4">
                <span>Subtotal</span>
                <span>{formatMoney(totals.subtotal)}</span>
              </Flex>
              <FlexColumn className="gap-2">
                <Button
                  width="full"
                  variant="lime"
                  onClick={() => {
                    setCartOpen(false);
                    router.push(AppRoutes.Checkout);
                  }}
                >
                  Proceed to checkout ↗
                </Button>
                <Button
                  width="full"
                  variant="outline"
                  size="small"
                  onClick={() => {
                    setCartOpen(false);
                    router.push(AppRoutes.Cart);
                  }}
                >
                  View full bag
                </Button>
              </FlexColumn>
            </Div>
          )}
        </DialogContent>
      </Dialog>

      {/* Watch Finder Modal */}
      <Dialog open={finderOpen} onOpenChange={setFinderOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Find your watch</DialogTitle>
            <DialogDescription>
              Pick your preferred display style and budget to narrow down our collection.
            </DialogDescription>
          </DialogHeader>

          <Div className="space-y-4">
            <Div>
              <p className="text-xs font-semibold mb-2">1. Choose style</p>
              <div className="grid grid-cols-2 gap-2.5">
                {(["Analog", "Digital"] as const).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setFinderStyle(style)}
                    className={`p-4 border rounded-[3px] text-left cursor-pointer transition-colors ${
                      finderStyle === style
                        ? "bg-lime border-ink"
                        : "bg-surface-warm border-border-subtle hover:bg-lime/50"
                    }`}
                  >
                    <strong className="block text-sm">{style}</strong>
                    <span className="text-[11px] text-olive">
                      {style === "Analog"
                        ? "Mechanical & classic dials"
                        : "Retro & tough digital icons"}
                    </span>
                  </button>
                ))}
              </div>
            </Div>

            <Div>
              <p className="text-xs font-semibold mb-2">2. Maximum budget</p>
              <div className="grid grid-cols-2 gap-2.5">
                {[1000, 5000, 10000, 20000].map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setFinderBudget(cap)}
                    className={`p-3 border rounded-[3px] text-left cursor-pointer text-xs font-semibold ${
                      finderBudget === cap
                        ? "bg-lime border-ink"
                        : "bg-surface-warm border-border-subtle hover:bg-lime/50"
                    }`}
                  >
                    Under {formatMoney(cap)}
                  </button>
                ))}
              </div>
            </Div>

            {finderStyle && finderBudget && (
              <Div className="border-t border-border-cream pt-3">
                <p className="text-xs font-semibold mb-2">Matches for you</p>
                {finderMatches.length === 0 ? (
                  <p className="text-xs text-olive">
                    No watches matched under this budget—try raising the limit.
                  </p>
                ) : (
                  <Div className="space-y-2">
                    {finderMatches.map((m) => (
                      <Link
                        key={m.uuid}
                        href={buildRoute(AppRoutes.Product, { id: m.uuid })}
                        onClick={() => setFinderOpen(false)}
                        className="flex items-center justify-between p-2.5 bg-surface-photo rounded hover:bg-lime/40"
                      >
                        <Div>
                          <div className="text-xs font-semibold">{m.name}</div>
                          <div className="text-[11px] text-olive">
                            {m.brand} · {formatMoney(m.price)}
                          </div>
                        </Div>
                        <span className="text-xs font-bold">View ↗</span>
                      </Link>
                    ))}
                  </Div>
                )}
              </Div>
            )}
          </Div>
        </DialogContent>
      </Dialog>

      {/* Compare Floating Tray */}
      {!hideTray && (
        <aside
          aria-label="Selected watches for comparison"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[min(960px,calc(100%-2rem))] bg-forest text-white px-5 sm:px-6 py-3.5 rounded-[4px] shadow-2xl flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap"
        >
          <Div>
            <strong className="block text-[15px] font-bold leading-tight">
              {compareProducts.length} of 3 watches
            </strong>
            <span className="block text-xs text-[#bfc5b6] mt-1">
              {compareProducts.length < 2
                ? "Add another to compare."
                : "Compare side by side."}
            </span>
          </Div>

          <Flex className="gap-4 sm:gap-5 shrink-0">
            <Flex className="gap-2.5">
              {compareProducts.map((p) => (
                <button
                  key={p.uuid}
                  type="button"
                  title={`Remove ${p.name}`}
                  onClick={() => toggleCompare(p.uuid)}
                  className="relative w-11 h-[52px] bg-white rounded-[3px] p-1 cursor-pointer shrink-0"
                >
                  <Img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-lime text-ink font-bold text-[10px] flex items-center justify-center shadow-xs">
                    ×
                  </span>
                </button>
              ))}
            </Flex>

            <Button
              variant="lime"
              onClick={() => router.push(AppRoutes.Compare)}
              className="min-h-[50px] px-6 py-3 text-xs shrink-0"
            >
              Compare ({compareProducts.length}) ↗
            </Button>

            <button
              type="button"
              onClick={clearCompare}
              className="text-xs text-[#d6dacb] hover:text-white underline underline-offset-4 cursor-pointer shrink-0"
            >
              Clear
            </button>
          </Flex>
        </aside>
      )}

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-7 left-1/2 -translate-x-1/2 z-50 bg-[#252c21] text-white px-5 py-3 rounded-[5px] text-xs shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
};

export default StoreOverlays;
