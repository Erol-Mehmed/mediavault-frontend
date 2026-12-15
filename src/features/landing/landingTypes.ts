export interface MediaStatsResponse {
  media_type: 'movie' | 'tv' | 'book' | 'comic' | 'game';
  count: number;
}
