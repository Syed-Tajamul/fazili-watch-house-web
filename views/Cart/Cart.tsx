"use client";

import React from "react";
import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow } from "@/components/general/BaseComponents";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import CartItems from "./CartItems";
import CartSummary from "./CartSummary";

export const Cart: React.FC = () => {
  const {
    cart,
    authUser,
    totals,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span>Shopping bag</span>
      </div>

      <Div className="flex items-end justify-between gap-4 pb-8 flex-wrap">
        <Div>
          <Eyebrow>YOUR BAG</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
            Shopping bag.
          </h1>
        </Div>
        {authUser && cart.length > 0 && (
          <Button variant="outline" size="small" onClick={clearCart}>
            Clear bag
          </Button>
        )}
      </Div>

      {!authUser ? (
        <div className="text-center py-16">
          <h2 className="text-3xl font-bold text-ink">Sign in to view bag.</h2>
          <p className="text-sm text-olive my-4">
            Sign in with your account to view and manage your saved bag.
          </p>
          <Link href={AppRoutes.Account}>
            <Button variant="lime">Sign in ↗</Button>
          </Link>
        </div>
      ) : cart.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-3xl font-bold text-ink">Your bag is empty.</h2>
          <p className="text-sm text-olive my-4">
            Find a timepiece you love and add it to your bag.
          </p>
          <Link href={AppRoutes.Shop}>
            <Button>Explore all watches ↗</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10">
          <CartItems
            items={cart}
            subtotal={totals.subtotal}
            updateCartQty={updateCartQty}
            removeFromCart={removeFromCart}
          />
          <CartSummary totals={totals} />
        </div>
      )}
    </Container>
  );
};

export default Cart;
