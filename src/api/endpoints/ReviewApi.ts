import {
  apiClient,
} from '../client';

export interface CreateReviewPayload {
  rating: number;
  comment: string;
}

export interface Review {
  id: number;
  booking_id: number;
  rating: number;
  comment: string;
  provider_response?: string | null;
  created_at?: string;
  updated_at?: string;
}

interface CreateReviewResponse {
  message?: string;
  review: Review;
}

export const reviewApi = {
  createReview: async (
    bookingId: number | string,
    payload: CreateReviewPayload,
  ): Promise<Review> => {
    const response =
      await apiClient.post<CreateReviewResponse>(
        `/bookings/${bookingId}/review`,
        {
          review: {
            rating: payload.rating,
            comment: payload.comment,
          },
        },
      );

    return response.data.review;
  },

  getReview: async (
    reviewId: number | string,
  ): Promise<Review> => {
    const response =
      await apiClient.get<Review>(
        `/reviews/${reviewId}`,
      );

    return response.data;
  },

  updateReview: async (
    reviewId: number | string,
    payload: CreateReviewPayload,
  ): Promise<Review> => {
    const response =
      await apiClient.patch<{
        review: Review;
      }>(
        `/reviews/${reviewId}`,
        {
          review: {
            rating: payload.rating,
            comment: payload.comment,
          },
        },
      );

    return response.data.review;
  },

  deleteReview: async (
    reviewId: number | string,
  ): Promise<void> => {
    await apiClient.delete(
      `/reviews/${reviewId}`,
    );
  },
};