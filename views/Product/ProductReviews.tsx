"use client";

import React from "react";
import Link from "next/link";
import { ReviewQuery } from "@/apiService";
import Button from "@/components/buttons/Button";
import { Div, Eyebrow, Flex } from "@/components/general/BaseComponents";
import Input from "@/components/Inputs/Input";
import Label from "@/components/Labels/Labels";
import type { IAuthUser } from "@/apiService/auth/authTypes";
import type { Watch } from "@/lib/store-data";
import { AppRoutes } from "@/routes/routes";

interface ProductReviewsProps {
  product: Watch;
  authUser: IAuthUser | null;
  showToast: (message: string) => void;
}

export const ProductReviews: React.FC<ProductReviewsProps> = ({
  product,
  authUser,
  showToast,
}) => {
  const reviewLookupId = product.backendId ?? product.uuid;
  const { data: reviewsRes } = ReviewQuery.useQueryGetProductReviews(reviewLookupId);
  const { data: statsRes } = ReviewQuery.useQueryGetProductStats(reviewLookupId);
  const createReviewMut = ReviewQuery.useMutationCreateReview(reviewLookupId);

  const [reviewTitle, setReviewTitle] = React.useState("");
  const [reviewText, setReviewText] = React.useState("");
  const [reviewRating, setReviewRating] = React.useState(5);

  const reviews = reviewsRes?.data?.reviews ?? [];
  const reviewStats = statsRes?.data?.stats ?? reviewsRes?.data?.stats;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createReviewMut.mutateAsync({
        productId: product.backendId,
        rating: reviewRating,
        title: reviewTitle || undefined,
        review: reviewText,
      });
      setReviewTitle("");
      setReviewText("");
      showToast("Review submitted!");
    } catch {
      showToast("Could not submit review.");
    }
  };

  return (
    <section className="border-t border-border-cream pt-12 mt-12">
      <Flex className="justify-between gap-4 mb-6 flex-wrap">
        <Div>
          <Eyebrow>CUSTOMER REVIEWS</Eyebrow>
          <h2 className="text-2xl font-bold text-ink">
            {typeof reviewStats?.averageRating === "number"
              ? `${reviewStats.averageRating.toFixed(1)} ★ (${reviewStats.totalReviews ?? 0} reviews)`
              : "Reviews"}
          </h2>
        </Div>
        {authUser ? (
          <Label variant="success">Verified session ready</Label>
        ) : (
          <Link href={AppRoutes.Account} className="text-xs underline text-olive">
            Sign in to post a review ↗
          </Link>
        )}
      </Flex>

      {authUser && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-border-cream rounded-[4px] p-5 mb-6 max-w-xl"
        >
          <Flex className="gap-3 mb-3">
            <label className="text-xs font-semibold">Rating</label>
            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
              className="border border-border-input px-2 py-1 text-xs rounded"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </Flex>
          <Input
            placeholder="Review headline (optional)"
            value={reviewTitle}
            onChange={(e) => setReviewTitle(e.target.value)}
          />
          <Input
            required
            placeholder="Share your thoughts about this watch..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
          <Button
            type="submit"
            size="small"
            loading={createReviewMut.isPending}
          >
            Submit review
          </Button>
        </form>
      )}

      {reviews.length === 0 ? (
        <p className="text-xs text-olive">
          No customer reviews published yet for this timepiece.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white border border-border-cream rounded-[4px] p-5"
            >
              <Flex className="justify-between mb-2">
                <strong className="text-xs">
                  {rev.author
                    ? `${rev.author.firstName} ${rev.author.lastName}`
                    : "Verified Customer"}
                </strong>
                <Label variant="success">{rev.rating} ★</Label>
              </Flex>
              {rev.title && (
                <div className="text-sm font-semibold mb-1">{rev.title}</div>
              )}
              <p className="text-xs text-olive leading-relaxed">
                {rev.review}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductReviews;
