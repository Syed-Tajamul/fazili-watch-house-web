"use client";

import React from "react";

import { ReviewQuery } from "@/apiService";
import type { IBackendReview } from "@/apiService/review/reviewTypes";
import Button from "@/components/buttons/Button";
import { Flex } from "@/components/general/BaseComponents";
import Label from "@/components/Labels/Labels";
import Table from "@/components/table/Table";

interface ReviewListProps {
  reviews: IBackendReview[];
}

export const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  const updateReviewStatusMut = ReviewQuery.useMutationUpdateReviewStatus();

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <h2 className="text-lg font-bold mb-4">
        Customer reviews ({reviews.length})
      </h2>
      <Table
        emptyText="No customer reviews found."
        header={[
          { key: "rating", title: "Rating" },
          { key: "review", title: "Review" },
          { key: "status", title: "Status" },
          { key: "action", title: "Moderation" },
        ]}
        data={reviews.map((r) => ({
          rating: `${r.rating} ★`,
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
          action: (
            <Flex className="gap-2">
              <Button
                size="small"
                variant="outline"
                disabled={r.status === "approved"}
                onClick={() =>
                  updateReviewStatusMut.mutate({
                    id: r.id,
                    status: "approved",
                  })
                }
              >
                Approve
              </Button>
              <Button
                size="small"
                variant="outline"
                disabled={r.status === "rejected"}
                onClick={() =>
                  updateReviewStatusMut.mutate({
                    id: r.id,
                    status: "rejected",
                  })
                }
              >
                Reject
              </Button>
            </Flex>
          ),
        }))}
      />
    </div>
  );
};

export default ReviewList;
