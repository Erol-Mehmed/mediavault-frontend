import { api } from '@/shared/services/api';
import { MediaStatsResponse } from '@/features/landing/landingTypes';

export const landingService = {
  async getMediaStats(): Promise<MediaStatsResponse[]> {
    const response = await api.get<MediaStatsResponse[]>('/media/stats');

    return response.data;
  },
};
