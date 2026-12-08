import { useEffect, useState } from "react";
import type { Design } from "../domain/design";
import { catalog } from "../services/catalog";
import { href, money, orderHref } from "../shared/config/site";
import { filterSearch, readFilters } from "../features/catalog";
import { DesignCard } from "../components/DesignCard";
import {
  Breadcrumbs,
  Button,
  DesignImage,
  SectionHeading,
} from "../components/ui";
import { Process } from "../components/Process";
import { FavoriteButton } from "../components/FavoriteButton";

export function DesignDetails({ design }: { design: Design }) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [backSearch, setBackSearch] = useState("");
  useEffect(() => {
    setBackSearch(filterSearch(readFilters(window.location.search)));
  }, []);
  const selectedVariant = design.colorVariants[variantIndex];
  const related = catalog
    .list()
    .filter((d) => d.categoryId === design.categoryId && d.id !== design.id)
    .slice(0, 3);
  return (
    <>
      <div className="container">
        <Breadcrumbs
          title={design.title}
          middle={{ title: "Каталог", to: href(`catalog/${backSearch}`) }}
        />
        <a className="back-link" href={href(`catalog/${backSearch}`)}>
          Вернуться к дизайнам
        </a>
      </div>
      <section className="container detail-layout">
        <div className="detail-gallery">
          <DesignImage
            source={design.coverImage}
            title={design.title}
            hero
            sizes="(max-width: 760px) 100vw, 55vw"
          />
          <p className="small-copy">
            На изображении — демонстрационный пример дизайна.
          </p>
          {design.previewImages
            .filter((p) => p !== design.coverImage)
            .map((p) => (
              <DesignImage key={p} source={p} title={design.title} />
            ))}
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{design.format} · Коллекция WINX</p>
          <h1>{design.title}</h1>
          <p className="detail-description">{design.description}</p>
          <div className="detail-price">
            <strong>{money(design.price)}</strong>
            <span>
              Адаптация готового дизайна
              <br />
              Обычно 1–2 дня
            </span>
          </div>
          {design.priceNote && (
            <p className="small-copy price-note">{design.priceNote}</p>
          )}
          {design.colorVariants.length > 0 && (
            <fieldset className="variant-picker">
              <legend>Цветовые варианты</legend>
              <div>
                {design.colorVariants.map((v, i) => (
                  <button
                    className="variant-button"
                    key={v.name}
                    type="button"
                    aria-pressed={i === variantIndex}
                    onClick={() => setVariantIndex(i)}
                  >
                    <span style={{ backgroundColor: v.color }} />
                    {v.name}
                  </button>
                ))}
              </div>
              <p className="small-copy">
                Выбранный вариант: {selectedVariant.name}. Его можно посмотреть
                в демоверсии; обложка показывает исходный пример.
              </p>
            </fieldset>
          )}
          <div className="detail-actions">
            {design.demoUrl && (
              <Button
                to={selectedVariant?.url || design.demoUrl}
                variant="outline"
                external
              >
                Посмотреть демоверсию
              </Button>
            )}
            <Button
              to={orderHref(
                `${design.title}${selectedVariant ? ` · ${selectedVariant.name}` : ""}`,
              )}
              external
            >
              Выбрать этот дизайн
            </Button>
          </div>
          <FavoriteButton design={design} />
          <p className="small-copy">
            Демоверсия откроется в новой вкладке. Для заказа перейдите в
            Telegram — мы обсудим ваше событие.
          </p>
          <div className="detail-included">
            <h2>Приглашение станет вашим</h2>
            <p>
              Обсудим тексты, фотографии и пожелания к оформлению. Нужные блоки
              в рамках выбранного сайта добавляем бесплатно.
            </p>
            <p>Музыка: +300 ₽. Дополнительная версия: 300–500 ₽.</p>
            <a href={href("services/")}>Подробнее об услугах</a>
          </div>
        </div>
      </section>
      <Process />
      <section className="section container">
        <SectionHeading
          label="В том же разделе"
          title={
            <>
              Ещё немного <em>вдохновения.</em>
            </>
          }
          action={
            <Button
              to={href(`catalog/?category=${design.categoryId}`)}
              variant="text"
            >
              Все дизайны категории
            </Button>
          }
        />
        <div className="design-grid">
          {related.map((d) => (
            <DesignCard key={d.id} design={d} />
          ))}
        </div>
      </section>
    </>
  );
}
