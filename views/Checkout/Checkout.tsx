"use client";

import React from "react";
import Link from "next/link";

import { AddressQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow } from "@/components/general/BaseComponents";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";

import AddressSelector from "./AddressSelector";
import OrderSummary from "./OrderSummary";

export const Checkout: React.FC = () => {
  const { cart, authUser, totals, showToast } = useStore();
  const { data: addressesRes } = AddressQuery.useQueryGetAddresses();
  const createAddressMut = AddressQuery.useMutationCreateAddress();

  const addresses = addressesRes?.data?.addresses ?? [];
  const [selectedAddressId, setSelectedAddressId] = React.useState<number | null>(
    null
  );

  if (!authUser) {
    return (
      <Container className="py-16 text-center">
        <h1 className="text-4xl font-bold text-ink">Sign in to check out.</h1>
        <p className="text-sm text-olive my-4">
          Sign in with your account to use your saved bag and delivery addresses.
        </p>
        <Link href={AppRoutes.Account}>
          <Button variant="lime">Sign in ↗</Button>
        </Link>
      </Container>
    );
  }

  if (cart.length === 0) {
    return (
      <Container className="py-16 text-center">
        <h1 className="text-4xl font-bold text-ink">Your bag is empty.</h1>
        <p className="text-sm text-olive my-4">
          Add a watch before heading to checkout.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button>Explore all watches ↗</Button>
        </Link>
      </Container>
    );
  }

  const handleSaveAddress = async (addressData: {
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  }) => {
    try {
      const res = await createAddressMut.mutateAsync({
        ...addressData,
        isDefault: addresses.length === 0,
      });
      if (res.data?.address?.id) {
        setSelectedAddressId(res.data.address.id);
      }
      showToast("Delivery address saved.");
    } catch (err) {
      showToast(
        (err as { message?: string })?.message || "Could not save address."
      );
    }
  };

  return (
    <Container className="pb-16">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span>Checkout</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12">
        <Div>
          <Eyebrow>CHECKOUT</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight text-ink mb-4">
            Delivery address.
          </h1>

          <AddressSelector
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            setSelectedAddressId={setSelectedAddressId}
            onSaveAddress={handleSaveAddress}
            isSaving={createAddressMut.isPending}
          />

          <div className="bg-status-warning-bg border border-border-cream rounded-[4px] p-4 mt-5 text-xs text-status-warning-text">
            <strong>Order placement coming soon:</strong> You can manage your bag
            and saved delivery addresses now; online checkout and payments will be
            enabled shortly.
          </div>
        </Div>

        <OrderSummary cart={cart} totals={totals} />
      </div>
    </Container>
  );
};

export default Checkout;
