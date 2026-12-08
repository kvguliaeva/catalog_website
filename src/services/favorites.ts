export const FAVORITES_STORAGE_KEY = "winx:favorites:v1";

export interface FavoritesStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function parseFavoriteIds(
  value: string | null,
  validIds: readonly string[],
): string[] {
  try {
    const parsed: unknown = JSON.parse(value || "[]");
    if (!Array.isArray(parsed)) return [];
    const allowed = new Set(validIds);
    return [
      ...new Set(
        parsed.filter(
          (id): id is string => typeof id === "string" && allowed.has(id),
        ),
      ),
    ];
  } catch {
    return [];
  }
}

export function readFavorites(
  storage: FavoritesStorage | null,
  validIds: readonly string[],
) {
  if (!storage) return { ids: [] as string[], available: false };
  try {
    return {
      ids: parseFavoriteIds(storage.getItem(FAVORITES_STORAGE_KEY), validIds),
      available: true,
    };
  } catch {
    return { ids: [] as string[], available: false };
  }
}

export function saveFavorites(
  storage: FavoritesStorage | null,
  ids: readonly string[],
): boolean {
  try {
    if (!storage) return false;
    storage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}
