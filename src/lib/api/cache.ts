export const CACHE_TTL_MS = 20_000;

// 直近のfetchがTTL以内なら再フェッチ不要と判定する
export function isCacheFresh(fetchedAt: number | null): boolean {
  return fetchedAt !== null && Date.now() - fetchedAt < CACHE_TTL_MS;
}
