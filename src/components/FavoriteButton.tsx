import type { Design } from "../domain/design";
import { useFavorites } from "../features/favorites";

export function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

export function FavoriteButton({
  design,
  compact = false,
}: {
  design: Pick<Design, "id" | "title">;
  compact?: boolean;
}) {
  const { ids, toggle } = useFavorites();
  const saved = ids.includes(design.id);
  const label = `${saved ? "Убрать из избранного" : "Добавить в избранное"} «${design.title}»`;
  return (
    <button
      type="button"
      className={`favorite-button ${compact ? "favorite-button--compact" : "favorite-button--text"}`}
      aria-label={label}
      title={label}
      aria-pressed={saved}
      onClick={() => toggle(design.id)}
    >
      <HeartIcon />
      {!compact && <span>{saved ? "В избранном" : "В избранное"}</span>}
    </button>
  );
}
