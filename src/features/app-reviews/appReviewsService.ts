import { GetOverallRatingResponse } from '@/features/app-reviews/appReviewsTypes';
import { api } from '@/shared/services/api';

export const appReviewsService = {
  async getOverallRating(): Promise<GetOverallRatingResponse> {
    const response = await api.get<GetOverallRatingResponse>('/app-reviews');

    return response.data;
  },
};
