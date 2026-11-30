"use client";

import React from "react";
import { Icon } from "@iconify/react";

import { Container, Div, Flex } from "@/components/general/BaseComponents";
import { formatMoney, STORE_CONFIG } from "@/lib/store-data";

interface StorePerksProps {
  activeBrandsCount: number;
}

export const StorePerks: React.FC<StorePerksProps> = ({ activeBrandsCount }) => {
  const perks = [
    {
      icon: "lucide:shield-check",
      title: "Thoughtfully curated",
      desc: `${activeBrandsCount} active brands in store.`,
    },
    {
      icon: "lucide:truck",
      title: "Easy on the shipping",
      desc: `Free above ${formatMoney(STORE_CONFIG.shippingThreshold)}`,
    },
    {
      icon: "lucide:gift",
      title: "Made for gifting",
      desc: `A little extra care, from ${formatMoney(STORE_CONFIG.giftFee)}`,
    },
    {
      icon: "lucide:clock",
      title: "Built for real days",
      desc: "Everyday classics you'll actually wear.",
    },
  ];

  return (
    <Container className="pb-14">
      <div className="border-y border-border-cream grid grid-cols-2 lg:grid-cols-4 py-8 gap-6">
        {perks.map((perk) => (
          <Flex key={perk.title} className="gap-3.5 items-start">
            <Icon
              icon={perk.icon}
              width={22}
              height={22}
              className="text-ink shrink-0 mt-0.5"
            />
            <Div>
              <h3 className="text-xs font-bold text-ink mb-1">{perk.title}</h3>
              <p className="text-[11px] text-olive">{perk.desc}</p>
            </Div>
          </Flex>
        ))}
      </div>
    </Container>
  );
};

export default StorePerks;
