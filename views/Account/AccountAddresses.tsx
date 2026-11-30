"use client";

import React from "react";
import Link from "next/link";
import Button from "@/components/buttons/Button";
import { Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import { AppRoutes } from "@/routes/routes";

export interface SavedAddress {
  id: number;
  fullName: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault?: boolean;
}

interface AccountAddressesProps {
  addresses: SavedAddress[];
  onSetDefault: (id: number) => void;
  onDelete: (id: number) => void;
}

export const AccountAddresses: React.FC<AccountAddressesProps> = ({
  addresses,
  onSetDefault,
  onDelete,
}) => {
  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <Flex className="justify-between mb-4">
        <h2 className="text-lg font-bold">
          Saved addresses ({addresses.length})
        </h2>
        <Link href={AppRoutes.Checkout}>
          <Button size="small" variant="outline">
            Manage in checkout ↗
          </Button>
        </Link>
      </Flex>
      {addresses.length === 0 ? (
        <p className="text-xs text-olive">
          No delivery addresses saved yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="p-4 border border-border-cream rounded text-xs space-y-2"
            >
              <Flex className="justify-between">
                <strong>{addr.fullName}</strong>
                {addr.isDefault && <Label variant="success">Default</Label>}
              </Flex>
              <p className="text-olive">
                {addr.addressLine1}, {addr.city}, {addr.state}{" "}
                {addr.postalCode}
              </p>
              <Flex className="gap-2">
                {!addr.isDefault && (
                  <button
                    type="button"
                    onClick={() => onSetDefault(addr.id)}
                    className="text-[11px] underline text-ink cursor-pointer"
                  >
                    Set default
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDelete(addr.id)}
                  className="text-[11px] underline text-status-error-text cursor-pointer"
                >
                  Delete
                </button>
              </Flex>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AccountAddresses;
