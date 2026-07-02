import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY_PREFIX = "my-dorama-diary:favorites";

function getStorageKey(userId: number | null | undefined) {
  return `${STORAGE_KEY_PREFIX}:${userId ?? "guest"}`;
}

function readFavoriteIds(storageKey: string) {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const rawValue = window.localStorage.getItem(storageKey);
    if (!rawValue) {
      return [];
    }

    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((value): value is number => Number.isInteger(value));
  } catch {
    return [];
  }
}

export default function useFavoriteDoramas(userId: number | null | undefined) {
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  useEffect(() => {
    setFavoriteIds(readFavoriteIds(getStorageKey(userId)));
  }, [userId]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(getStorageKey(userId), JSON.stringify(favoriteIds));
  }, [favoriteIds, userId]);

  const isFavorite = useCallback((doramaId: number) => favoriteIds.includes(doramaId), [favoriteIds]);

  const toggleFavorite = useCallback((doramaId: number) => {
    setFavoriteIds((current) =>
      current.includes(doramaId)
        ? current.filter((id) => id !== doramaId)
        : [...current, doramaId]
    );
  }, []);

  const removeFavorite = useCallback((doramaId: number) => {
    setFavoriteIds((current) => {
      if (!current.includes(doramaId)) {
        return current;
      }

      return current.filter((id) => id !== doramaId);
    });
  }, []);

  const syncFavorites = useCallback((validIds: number[]) => {
    setFavoriteIds((current) => {
      const next = current.filter((id) => validIds.includes(id));

      if (next.length === current.length && next.every((id, index) => id === current[index])) {
        return current;
      }

      return next;
    });
  }, []);

  return {
    favoriteIds,
    favoriteCount: favoriteIds.length,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    syncFavorites,
  };
}
