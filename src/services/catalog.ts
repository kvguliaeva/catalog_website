import rawDesigns from "../data/designs.json";
import { categories } from "../data/categories";
import type { Design } from "../domain/design";

// Data access stays here. A future API adapter can expose the same model.
export const designs: Design[] = rawDesigns;
export const catalog = {
  list: () => designs.filter((d) => d.isPublished),
  bySlug: (slug: string) =>
    designs.find((d) => d.slug === slug && d.isPublished),
  featured: () => designs.filter((d) => d.isPublished && d.isFeatured),
  categories: () =>
    categories
      .filter((c) =>
        designs.some((d) => d.isPublished && d.categoryId === c.id),
      )
      .sort((a, b) => a.sortOrder - b.sortOrder),
};
