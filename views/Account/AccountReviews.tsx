"use client";

import React from "react";
import Label from "@/components/Labels/Labels";
import Table from "@/components/table/Table";

export interface UserReview {
  id: number;
  rating: number;
  title?: string | null;
  review: string;
  status: string;
}

interface AccountReviewsProps {
  reviews: UserReview[];
}

export const AccountReviews: React.FC<AccountReviewsProps> = ({ reviews }) => {
  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <h2 className="text-lg font-bold mb-4">
        My reviews ({reviews.length})
      </h2>
      <Table
        emptyText="You haven't submitted any reviews yet."
        header={[
          { key: "rating", title: "Rating" },
          { key: "title", title: "Headline" },
          { key: "review", title: "Review" },
          { key: "status", title: "Status" },
        ]}
        data={reviews.map((r) => ({
          rating: `${r.rating} ★`,
          title: r.title || "-",
          review: r.review,
          status: (
            <Label
              variant={
                r.status === "approved"
                  ? "success"
                  : r.status === "rejected"
                    ? "error"
                    : "warning"
              }
            >
              {r.status}
            </Label>
          ),
        }))}
      />
    </div>
  );
};

export default AccountReviews;
