import { href, site, orderHref } from "../shared/config/site";
import { Bow, Button } from "./ui";

export function StudioCTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <Bow />
        <p className="eyebrow">Начнём с вашего праздника</p>
        <h2>
          У каждой истории —<br />
          <em>своё приглашение.</em>
        </h2>
        <p>
          Выберите то, что откликается вам.
          <br />А мы позаботимся о деталях.
        </p>
        <div className="actions">
          <Button to={href("catalog/")}>Выбрать дизайн</Button>
          <Button to={orderHref()} variant="text" external>
            Обсудить свою идею
          </Button>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-top">
        <a
          className="footer-logo"
          href={href()}
          aria-label="WINX WEDDING STUDIO — главная"
        >
          <picture>
            <source
              media="(max-width: 640px)"
              srcSet={href("brand/WINX_compact_blue.svg")}
            />
            <img
              src={href("brand/WINX_primary_blue.svg")}
              alt="WINX WEDDING STUDIO"
              width="280"
              height="156"
            />
          </picture>
        </a>
        <p className="footer-message">
          Сайты-приглашения
          <br />
          для ваших важных событий.
        </p>
        <nav aria-label="Навигация в подвале">
          <a href={href("catalog/")}>Каталог дизайнов</a>
          <a href={href("services/")}>Услуги</a>
          <a href={href("about/")}>О студии и заказе</a>
          <a href={href("faq/")}>Вопросы и контакты</a>
        </nav>
        <div className="footer-contacts">
          <a href={site.telegram} target="_blank" rel="noopener noreferrer">
            Telegram · @ochkowinx
          </a>
          <a href={site.vk} target="_blank" rel="noopener noreferrer">
            ВКонтакте · @ochkowinx
          </a>
          <a href={site.phoneHref}>
            Телефон / MAX
            <br />
            {site.phone}
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} WINX WEDDING STUDIO</span>
        <span>С вниманием к вашей истории</span>
      </div>
    </footer>
  );
}
