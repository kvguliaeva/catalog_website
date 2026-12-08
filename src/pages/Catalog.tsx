import { useEffect, useRef, useState } from "react";
import { catalog } from "../services/catalog";
import {
  defaultFilters,
  readFilters,
  filterSearch,
  filterDesigns,
  countLabel,
  type CatalogFilters,
} from "../features/catalog";
import { DesignCard } from "../components/DesignCard";
import { Breadcrumbs, Button } from "../components/ui";
import { money, orderHref } from "../shared/config/site";
import { useFavorites } from "../features/favorites";
import { HeartIcon } from "../components/FavoriteButton";

export function Catalog() {
  const favorites = useFavorites();
  const [filters, setFilters] = useState<CatalogFilters>(defaultFilters);
  const ready = useRef(false);
  const addedCard = useRef<HTMLDivElement>(null);
  const focusNewCards = useRef(false);
  const results = filterDesigns(catalog.list(), filters, favorites.ids);
  const search = filterSearch(filters);
  useEffect(() => {
    setFilters(readFilters(window.location.search));
    ready.current = true;
    const onPop = () => setFilters(readFilters(window.location.search));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    if (!ready.current) return;
    // Read the first URL before serializing interactive state.
    if (filters === defaultFilters && window.location.search) return;
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${search}`,
    );
  }, [filters, search]);
  useEffect(() => {
    if (focusNewCards.current) {
      addedCard.current?.querySelector("a")?.focus();
      focusNewCards.current = false;
    }
  }, [filters.limit]);
  const update = (change: Partial<CatalogFilters>) =>
    setFilters((current) => ({ ...current, ...change, limit: 9 }));
  const reset = () =>
    setFilters({ ...defaultFilters, favoritesOnly: filters.favoritesOnly });
  const showAll = () => setFilters({ ...defaultFilters });
  const emptyFavorites = filters.favoritesOnly && favorites.ids.length === 0;
  const filtered =
    filters.category !== "all" ||
    Boolean(filters.query) ||
    filters.sort !== "studio";
  return (
    <>
      <section className="container page-intro catalog-intro">
        <Breadcrumbs title="Каталог" />
        <p className="eyebrow">
          {filters.favoritesOnly ? "Ваша коллекция WINX" : "Коллекция WINX"}
        </p>
        <h1>
          {filters.favoritesOnly ? (
            <>
              Ваше
              <br />
              <em>избранное.</em>
            </>
          ) : (
            <>
              Найдите <em>своё</em>
              <br />
              приглашение.
            </>
          )}
        </h1>
        <div className="intro-bottom">
          <p>
            {filters.favoritesOnly ? (
              <>
                Соберите здесь всё, что понравилось.
                <br />
                Сравнивайте и выбирайте свой дизайн.
              </>
            ) : (
              <>
                Разные настроения. Разные истории.
                <br />И тот самый дизайн — для вашего праздника.
              </>
            )}
          </p>
          <p className="catalog-fact">
            {filters.favoritesOnly ? (
              <>
                Сохранено: {countLabel(favorites.ids.length)}
                <span>Дизайны, которые вам понравились</span>
              </>
            ) : (
              <>
                От {money(Math.min(...catalog.list().map((d) => d.price)))}
                <span>Адаптация обычно за 1–2 дня</span>
              </>
            )}
          </p>
        </div>
      </section>
      <section
        className="container catalog-section"
        aria-label="Каталог дизайнов"
      >
        <h2 className="sr-only">Дизайны из коллекции</h2>
        <div className="catalog-saved-toolbar">
          <button
            className="favorites-filter"
            type="button"
            aria-pressed={filters.favoritesOnly}
            onClick={() => update({ favoritesOnly: !filters.favoritesOnly })}
          >
            <HeartIcon />
            <span>Избранное</span>
            <span className="favorites-count">{favorites.ids.length}</span>
          </button>
          <p>
            {favorites.persistent
              ? "Ваш выбор сохраняется в этом браузере."
              : "Добавляйте понравившиеся дизайны в свою подборку."}
          </p>
        </div>
        <div className="catalog-controls">
          <div className="category-tabs" role="group" aria-label="Тип события">
            <button
              type="button"
              aria-pressed={filters.category === "all"}
              onClick={() => update({ category: "all" })}
            >
              Все дизайны <span>{catalog.list().length}</span>
            </button>
            {catalog.categories().map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filters.category === c.id}
                onClick={() => update({ category: c.id })}
              >
                {c.title}
                <span>
                  {catalog.list().filter((d) => d.categoryId === c.id).length}
                </span>
              </button>
            ))}
          </div>
          <label className="search-field">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <span className="sr-only">Поиск по названию и описанию</span>
            <input
              type="search"
              value={filters.query}
              onChange={(e) => update({ query: e.target.value })}
              placeholder="Название или настроение"
              maxLength={120}
            />
          </label>
        </div>
        <div className="catalog-results-bar">
          <div className="results-status">
            <p role="status" aria-live="polite" aria-atomic="true">
              Найдено: {countLabel(results.length)}
            </p>
            {filtered && (
              <button className="text-button" type="button" onClick={reset}>
                Сбросить фильтры
              </button>
            )}
          </div>
          <label className="sort-field">
            <span>Сортировка</span>
            <select
              value={filters.sort}
              onChange={(e) =>
                update({ sort: e.target.value as CatalogFilters["sort"] })
              }
            >
              <option value="studio">Порядок коллекции</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="title">По названию</option>
            </select>
          </label>
        </div>
        {filters.favoritesOnly && !favorites.ready ? (
          <p className="favorites-loading" role="status">
            Открываем избранное…
          </p>
        ) : results.length ? (
          <>
            <div className="design-grid catalog-grid">
              {results.slice(0, filters.limit).map((d, i) => (
                <div
                  key={d.id}
                  ref={i === filters.limit - 9 ? addedCard : undefined}
                >
                  <DesignCard design={d} search={search} />
                </div>
              ))}
            </div>
            {results.length > filters.limit && (
              <div className="load-more">
                <p>
                  Показано {Math.min(filters.limit, results.length)} из{" "}
                  {results.length}
                </p>
                <button
                  type="button"
                  className="button button--outline"
                  onClick={() => {
                    focusNewCards.current = true;
                    setFilters((current) => ({
                      ...current,
                      limit: current.limit + 9,
                    }));
                  }}
                >
                  Показать ещё {Math.min(9, results.length - filters.limit)}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <p className="eyebrow">
              {emptyFavorites ? "Понравилось? Сохраните" : "Попробуем иначе"}
            </p>
            <h2>
              {emptyFavorites ? (
                <>
                  Здесь будут ваши
                  <br />
                  <em>любимые дизайны.</em>
                </>
              ) : (
                <>
                  Ваш дизайн ещё
                  <br />
                  не нашёлся.
                </>
              )}
            </h2>
            <p>
              {emptyFavorites ? (
                <>
                  Нажмите на сердечко у понравившегося дизайна —<br />и он
                  появится в избранном.
                </>
              ) : (
                <>
                  Измените запрос или сбросьте фильтры,
                  <br />
                  чтобы увидеть{" "}
                  {filters.favoritesOnly
                    ? "сохранённые дизайны"
                    : "всю коллекцию"}
                  .
                </>
              )}
            </p>
            <button
              className="button button--primary"
              type="button"
              onClick={
                filters.favoritesOnly && !emptyFavorites ? reset : showAll
              }
            >
              {filters.favoritesOnly && !emptyFavorites
                ? "Сбросить фильтры"
                : "Показать все дизайны"}
            </button>
          </div>
        )}
        <div className="catalog-help">
          <div>
            <h2>Не можете выбрать?</h2>
            <p>
              Расскажите о вашем празднике — поможем найти подходящий дизайн.
            </p>
          </div>
          <Button to={orderHref()} variant="outline" external>
            Помогите с выбором
          </Button>
        </div>
      </section>
    </>
  );
}
