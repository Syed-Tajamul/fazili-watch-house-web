import type React from "react";
import Link from "next/link";

import { Container, Eyebrow } from "@/components/general/BaseComponents";
import { formatMoney, STORE_CONFIG } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

export type PolicyPageKind = "about" | "help" | "returns" | "privacy" | "contact";

export const copyMap: Record<
  PolicyPageKind,
  {
    crumb: string;
    title: string;
    lead: string;
    sections: Array<{ heading: string; body: string }>;
  }
> = {
  about: {
    crumb: "About",
    title: "Good times start here.",
    lead: "Fazli Watch House brings together watches with character and craft.",
    sections: [
      {
        heading: "Curated for everyday icons",
        body: "Every timepiece in our collection is curated and verified for authenticity.",
      },
    ],
  },
  help: {
    crumb: "Help",
    title: "A little help, right on time.",
    lead: "Browse by brand, filter by category, save favourites, and manage your bag.",
    sections: [
      {
        heading: "Delivery & shipping",
        body: `Standard shipping is ${formatMoney(STORE_CONFIG.shippingFee)} and free above ${formatMoney(STORE_CONFIG.shippingThreshold)}.`,
      },
    ],
  },
  returns: {
    crumb: "Returns",
    title: "Care for your next companion.",
    lead: "Keep your watch clean and dry, and follow the care instructions for its model.",
    sections: [
      {
        heading: "Returns & warranty",
        body: "Official manufacturer care guidelines and warranty details apply to every timepiece.",
      },
    ],
  },
  privacy: {
    crumb: "Privacy",
    title: "Your details, your choice.",
    lead: "Your account details, saved addresses, bag, and wishlist are kept secure and private.",
    sections: [
      {
        heading: "Account controls",
        body: "Manage your profile and saved addresses anytime from the Account page.",
      },
    ],
  },
  contact: {
    crumb: "Contact",
    title: "Let's make time.",
    lead: "Get in touch with Fazli Watch House for watch recommendations or order assistance.",
    sections: [
      {
        heading: "Fazli Watch House",
        body: "Use your Account page or Store Admin to manage customer records.",
      },
    ],
  },
};

export interface PolicyContentProps {
  kind: PolicyPageKind;
}

export const PolicyContent: React.FC<PolicyContentProps> = ({ kind }) => {
  const data = copyMap[kind];

  return (
    <Container className="pb-20">
      <div className="flex gap-2.5 text-[11px] text-olive py-6">
        <Link href={AppRoutes.Home} className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <span>{data.crumb}</span>
      </div>

      <article className="max-w-[750px] mx-auto pt-4">
        <Eyebrow>FAZLI WATCH HOUSE</Eyebrow>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-6">
          {data.title}
        </h1>
        <p className="text-sm text-olive leading-[1.85]">{data.lead}</p>
        {data.sections.map((sec) => (
          <div key={sec.heading}>
            <h2 className="text-2xl font-bold text-ink mt-8 mb-3">
              {sec.heading}
            </h2>
            <p className="text-sm text-olive leading-[1.85]">{sec.body}</p>
          </div>
        ))}
      </article>
    </Container>
  );
};

export default PolicyContent;
