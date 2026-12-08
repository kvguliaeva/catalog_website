import { catalog } from "../services/catalog";
import { href, money, orderHref } from "../shared/config/site";
import { Button, SectionHeading } from "./ui";

export function Formats() {
  const minimumPrice = Math.min(...catalog.list().map((d) => d.price));
  return (
    <section className="section container formats-section">
      <SectionHeading
        label="Три способа создать ваше приглашение"
        title={
          <>
            Ваша идея. <em>Наше воплощение.</em>
          </>
        }
      />
      <div className="formats-grid">
        <article className="format format--featured">
          <p className="eyebrow">Из коллекции студии</p>
          <h3>Готовый дизайн</h3>
          <p>
            Вы выбираете оформление из каталога, а мы адаптируем тексты,
            фотографии и детали под ваш праздник.
          </p>
          <div className="format-facts">
            <strong>от {money(minimumPrice)}</strong>
            <span>Обычно 1–2 дня</span>
          </div>
          <Button to={href("catalog/")} variant="text">
            Найти свой дизайн
          </Button>
        </article>
        <article className="format">
          <p className="eyebrow">По вашему вдохновению</p>
          <h3>По референсу</h3>
          <p>
            У вас есть пример, который нравится? Обсудим его и создадим
            приглашение по вашему референсу.
          </p>
          <div className="format-facts">
            <strong>По договорённости</strong>
            <span>Сроки обсудим лично</span>
          </div>
          <Button to={orderHref("по референсу")} variant="text" external>
            Обсудить референс
          </Button>
        </article>
        <article className="format">
          <p className="eyebrow">С чистого листа</p>
          <h3>Индивидуальный</h3>
          <p>
            Придумаем оформление с нуля, от настроения и композиции до маленьких
            деталей вашей истории.
          </p>
          <div className="format-facts">
            <strong>По договорённости</strong>
            <span>Сроки обсудим лично</span>
          </div>
          <Button to={orderHref("индивидуальный")} variant="text" external>
            Рассказать об идее
          </Button>
        </article>
      </div>
    </section>
  );
}
