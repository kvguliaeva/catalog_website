import type { Design } from "../domain/design";
import { href, money } from "../shared/config/site";
import { DesignImage } from "./ui";
import { FavoriteButton } from "./FavoriteButton";

export function DesignCard({
  design,
  search = "",
}: {
  design: Design;
  search?: string;
}) {
  const detailsHref = href(`designs/${design.slug}/${search}`);
  return (
    <article className="design-card">
      <FavoriteButton design={design} compact />
      <a
        href={detailsHref}
        className="design-card-link"
        aria-label={`Посмотреть дизайн «${design.title}», ${money(design.price)}`}
      >
        <div className="design-card-media">
          <DesignImage source={design.coverImage} title={design.title} />
          <span className="card-view">Подробнее о дизайне</span>
        </div>
        <div className="design-card-meta">
          <div>
            <p className="card-category">{design.format}</p>
            <h3>{design.title}</h3>
          </div>
          <span className="card-price">{money(design.price)}</span>
        </div>
      </a>
      {design.colorVariants.length > 1 && (
        <p className="variant-hint">
          <span className="swatches" aria-hidden="true">
            {design.colorVariants.map((v) => (
              <span key={v.name} style={{ backgroundColor: v.color }} />
            ))}
          </span>
          {design.colorVariants.length} цветовых варианта
        </p>
      )}
      <div className="design-card-actions">
        {design.demoUrl && (
          <a
            className="button button--outline design-demo-link"
            href={design.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Посмотреть вживую «${design.title}» (новая вкладка)`}
          >
            Посмотреть вживую
          </a>
        )}
        <a
          className="design-details-link"
          href={detailsHref}
          aria-label={`О дизайне «${design.title}»`}
        >
          О дизайне
        </a>
      </div>
    </article>
  );
}
