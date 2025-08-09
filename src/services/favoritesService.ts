const FAVORITES_KEY = "spacex_favorites";

function readStore(): string[] {
  const raw = localStorage.getItem(FAVORITES_KEY);
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw) as unknown;
    return Array.isArray(arr) ? (arr.filter((x) => typeof x === "string") as string[]) : [];
  } catch {
    return [];
  }
}

function writeStore(ids: string[]): void {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

export function getFavorites(): string[] {
  return readStore();
}

export function toggleFavorite(id: string): string[] {
  const current = readStore();
  const updated = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  writeStore(updated);
  return updated;
}

export function isFavorite(id: string): boolean {
  return readStore().includes(id);
}
