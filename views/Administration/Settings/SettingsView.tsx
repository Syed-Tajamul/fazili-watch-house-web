"use client";

import React from "react";

import { Flex } from "@/components/general/BaseComponents";
import type { IAuthUser } from "@/apiService/auth/authTypes";

interface SettingsViewProps {
  isBackendConnected: boolean;
  authUser: IAuthUser | null;
  mode?: "settings" | "integrations" | "profile";
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  isBackendConnected,
  authUser,
  mode = "settings",
}) => {
  if (mode === "integrations") {
    return (
      <div className="bg-white border border-border-cream rounded-[5px] p-6 max-w-2xl">
        <Flex className="justify-between mb-2">
          <h3 className="text-xl font-bold">Storefront Services</h3>
          <span
            className={`text-xs px-2 py-0.5 rounded font-mono ${
              isBackendConnected
                ? "bg-[#e5edda] text-[#75a240]"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {isBackendConnected ? "Connected" : "Offline"}
          </span>
        </Flex>
        <p className="text-xs text-olive">
          Catalogue, customer accounts, bags, wishlists, addresses, and reviews
          are synchronized automatically.
        </p>
      </div>
    );
  }

  if (mode === "profile" && authUser) {
    return (
      <div className="bg-white border border-border-cream rounded-[5px] p-6 max-w-xl text-xs space-y-2">
        <h2 className="text-lg font-bold">
          {authUser.firstName} {authUser.lastName}
        </h2>
        <p className="text-olive">{authUser.email}</p>
        <span className="inline-block px-2 py-0.5 text-[10px] bg-[#e5edda] text-[#75a240] rounded font-mono">
          {authUser.role}
        </span>
      </div>
    );
  }

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6 max-w-xl text-xs space-y-2">
      <h2 className="text-lg font-bold">Store Configuration</h2>
      <p className="text-olive">
        Connection status:{" "}
        <strong>{isBackendConnected ? "Online" : "Offline"}</strong>
      </p>
    </div>
  );
};

export default SettingsView;
