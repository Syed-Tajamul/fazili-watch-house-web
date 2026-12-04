"use client";

import React from "react";
import Button from "@/components/buttons/Button";
import { Div } from "@/components/general/BaseComponents";
import Input from "@/components/Inputs/Input";

export interface AddressItem {
  id: number;
  fullName: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  isDefault?: boolean;
}

interface AddressSelectorProps {
  addresses: AddressItem[];
  selectedAddressId: number | null;
  setSelectedAddressId: (id: number) => void;
  onSaveAddress: (address: {
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  }) => Promise<boolean>;
  isSaving: boolean;
  disabled?: boolean;
}

export const AddressSelector: React.FC<AddressSelectorProps> = ({
  addresses,
  selectedAddressId,
  setSelectedAddressId,
  onSaveAddress,
  isSaving,
  disabled = false,
}) => {
  const [fullName, setFullName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [addressLine1, setAddressLine1] = React.useState("");
  const [city, setCity] = React.useState("");
  const [stateName, setStateName] = React.useState("");
  const [country, setCountry] = React.useState("India");
  const [postalCode, setPostalCode] = React.useState("");
  const [formError, setFormError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;

    const trimmed = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      addressLine1: addressLine1.trim(),
      city: city.trim(),
      state: stateName.trim(),
      country: country.trim(),
      postalCode: postalCode.trim(),
    };

    if (
      !trimmed.fullName ||
      !trimmed.phone ||
      !trimmed.addressLine1 ||
      !trimmed.city ||
      !trimmed.state ||
      !trimmed.country ||
      !trimmed.postalCode
    ) {
      setFormError("Please fill in all required delivery address fields.");
      return;
    }

    if (trimmed.phone.replace(/\D/g, "").length < 7) {
      setFormError("Please enter a valid phone number.");
      return;
    }

    setFormError("");
    const saved = await onSaveAddress(trimmed);
    if (saved) {
      setFullName("");
      setPhone("");
      setAddressLine1("");
      setCity("");
      setStateName("");
      setPostalCode("");
    }
  };

  return (
    <Div>
      {addresses.length > 0 && (
        <div className="bg-white border border-border-cream rounded-[4px] p-6 mb-5 space-y-3">
          <h2 className="text-sm font-bold text-ink">
            Saved addresses
          </h2>
          {addresses.map((addr) => (
            <label
              key={addr.id}
              className={`flex items-start gap-3 border p-3.5 rounded-[3px] text-xs cursor-pointer ${
                (selectedAddressId ?? (addr.isDefault ? addr.id : null)) ===
                addr.id
                  ? "bg-[#edf5dc] border-[#91a86a]"
                  : "border-border-cream"
              }`}
            >
              <input
                type="radio"
                name="savedAddress"
                checked={
                  (selectedAddressId ?? (addr.isDefault ? addr.id : null)) ===
                  addr.id
                }
                disabled={disabled}
                onChange={() => setSelectedAddressId(addr.id)}
                className="mt-0.5 accent-[#6c823e]"
              />
              <Div>
                <strong>{addr.fullName}</strong> · {addr.phone}
                <p className="text-olive mt-0.5">
                  {addr.addressLine1}, {addr.city}, {addr.state},{" "}
                  {addr.country} - {addr.postalCode}
                </p>
              </Div>
            </label>
          ))}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-border-cream rounded-[4px] p-6"
      >
        <h2 className="text-lg font-bold mb-4">Add new delivery address</h2>
        {formError && (
          <div className="mb-4 rounded-[3px] bg-status-error-bg px-3 py-2 text-xs text-status-error-text">
            {formError}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <Input
            label="Full name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Zaid Khan"
          />
          <Input
            label="Phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+919876543210"
          />
        </div>
        <Input
          label="Address line 1"
          required
          value={addressLine1}
          onChange={(e) => setAddressLine1(e.target.value)}
          placeholder="House / Street / Landmark"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <Input
            label="City"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Srinagar"
          />
          <Input
            label="State"
            required
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            placeholder="Jammu & Kashmir"
          />
          <Input
            label="Country"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
          <Input
            label="Postal code"
            required
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder="190001"
          />
        </div>
        <Button
          type="submit"
          variant="outline"
          loading={isSaving}
          disabled={disabled}
        >
          Save address to account
        </Button>
      </form>
    </Div>
  );
};

export default AddressSelector;
