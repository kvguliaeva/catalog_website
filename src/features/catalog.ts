import type { Design } from "../domain/design";

export type CatalogSort = "studio" | "price-asc" | "price-desc" | "title";
export interface CatalogFilters {
  category: string;
  query: string;
  sort: CatalogSort;
  limit: number;
  favoritesOnly: boolean;
}
export const defaultFilters: CatalogFilters = {
  category: "all",
  query: "",
  sort: "studio",
  limit: 9,
  favoritesOnly: false,
};
export function readFilters(search: string): CatalogFilters {
  const params = new URLSearchParams(search);
  const sort = params.get("sort");
  const limit = Number(params.get("limit"));
  return {
    category: params.get("category") || "all",
    favoritesOnly: params.get("favorites") === "1",
    query: (params.get("q") || "").slice(0, 120),
    sort: ["price-asc", "price-desc", "title"].includes(sort || "")
      ? (sort as CatalogSort)
      : "studio",
    limit:
      Number.isFinite(limit) && limit >= 9
        ? Math.min(Math.floor(limit), 999)
        : 9,
  };
}
export function filterSearch(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.query) params.set("q", filters.query);
  if (filters.sort !== "studio") params.set("sort", filters.sort);
  if (filters.limit > 9) params.set("limit", String(filters.limit));
  if (filters.favoritesOnly) params.set("favorites", "1");
  return params.size ? `?${params}` : "";
}
export function filterDesigns(
  designs: Design[],
  filters: CatalogFilters,
  favoriteIds: readonly string[] = [],
): Design[] {
  const query = filters.query.trim().toLocaleLowerCase("ru");
  return designs
    .filter(
      (d) =>
        d.isPublished &&
        (!filters.favoritesOnly || favoriteIds.includes(d.id)) &&
        (filters.category === "all" || d.categoryId === filters.category) &&
        (!query ||
          [d.title, d.description || "", ...d.tags]
            .join(" ")
            .toLocaleLowerCase("ru")
            .includes(query)),
    )
    .sort((a, b) => {
      if (filters.sort === "price-asc")
        return a.price - b.price || a.sortOrder - b.sortOrder;
      if (filters.sort === "price-desc")
        return b.price - a.price || a.sortOrder - b.sortOrder;
      if (filters.sort === "title") return a.title.localeCompare(b.title, "ru");
      return a.sortOrder - b.sortOrder;
    });
}
export function countLabel(count: number): string {
  const last = count % 10,
    lastTwo = count % 100;
  const noun =
    last === 1 && lastTwo !== 11
      ? "дизайн"
      : last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)
        ? "дизайна"
        : "дизайнов";
  return `${count} ${noun}`;
}
