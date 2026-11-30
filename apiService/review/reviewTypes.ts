export type ReviewStatus = "pending" | "approved" | "rejected";

export interface IReview {
  id: number;
  uuid?: string;
  productId: number;
  userId: number;
  rating: number;
  title?: string | null;
  review: string;
  status: ReviewStatus;
  isVerifiedPurchase?: boolean;
  createdAt?: string;
  author?: {
    id: number;
    firstName: string;
    lastName: string;
  };
}

export type IBackendReview = IReview;

export interface IReviewStats {
  averageRating: number;
  totalReviews: number;
  breakdown: Record<number, number> | Array<{ rating: number; count: number }>;
}

export interface ICreateReviewDTO {
  productId?: number | string;
  productUuid?: string;
  rating: number;
  title?: string | null;
  review: string;
}

export interface IUpdateReviewDTO {
  rating?: number;
  title?: string | null;
  review?: string;
}
