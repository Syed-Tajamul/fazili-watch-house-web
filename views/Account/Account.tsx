"use client";

import React from "react";
import Link from "next/link";

import { AddressQuery, AuthQuery, ReviewQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { useStore } from "@/providers/StoreProvider";
import { AppRoutes } from "@/routes/routes";
import { SignIn, SignUp } from "@/views/Auth/Auth";

import AccountAddresses from "./AccountAddresses";
import AccountReviews from "./AccountReviews";

export const Account: React.FC = () => {
  const { authUser } = useStore();
  const [mode, setMode] = React.useState<"login" | "register">("login");

  const logoutMut = AuthQuery.useMutationLogout();
  const { data: addressesRes } = AddressQuery.useQueryGetAddresses();
  const deleteAddressMut = AddressQuery.useMutationDeleteAddress();
  const setDefaultAddressMut = AddressQuery.useMutationSetDefaultAddress();
  const { data: myReviewsRes } = ReviewQuery.useQueryGetMyReviews();

  const addresses = addressesRes?.data?.addresses ?? [];
  const myReviews = myReviewsRes?.data?.reviews ?? [];

  if (!authUser) {
    if (mode === "register") {
      return <SignUp onSwitchToSignIn={() => setMode("login")} />;
    }
    return <SignIn onSwitchToSignUp={() => setMode("register")} />;
  }

  return (
    <Container className="py-14">
      <div className="max-w-[860px] mx-auto space-y-8">
        <Div>
          <Eyebrow>CUSTOMER ACCOUNT</Eyebrow>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
            Account &amp; saved details.
          </h1>
          <p className="text-sm text-olive mt-2">
            Manage your profile, saved delivery addresses, and watch reviews.
          </p>
        </Div>

        <div className="bg-white border border-border-cream rounded-[5px] p-6 space-y-4">
          <Flex className="justify-between flex-wrap gap-3">
            <Div>
              <Label variant="success">{authUser.role}</Label>
              <h2 className="text-2xl font-bold text-ink mt-2">
                {authUser.firstName} {authUser.lastName}
              </h2>
              <p className="text-xs text-olive">{authUser.email}</p>
            </Div>
            <Flex className="gap-2">
              {(authUser.role === "admin" || authUser.role === "superadmin") && (
                <Link href={AppRoutes.AdminOverview}>
                  <Button size="small" variant="lime">
                    Admin Portal ↗
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                size="small"
                loading={logoutMut.isPending}
                onClick={() => logoutMut.mutate()}
              >
                Sign out
              </Button>
            </Flex>
          </Flex>
        </div>

        <AccountAddresses
          addresses={addresses}
          onSetDefault={(id) => setDefaultAddressMut.mutate(id)}
          onDelete={(id) => deleteAddressMut.mutate(id)}
        />

        <AccountReviews reviews={myReviews} />
      </div>
    </Container>
  );
};

export default Account;
