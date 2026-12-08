import { FAQ } from "../components/FAQ";
import { Bow, Breadcrumbs, Button } from "../components/ui";
import { orderHref, site } from "../shared/config/site";

export function Contact() {
  return (
    <>
      <section className="container page-intro">
        <Breadcrumbs title="Вопросы и контакты" />
        <p className="eyebrow">Мы рядом</p>
        <h1>
          Давайте
          <br />
          <em>познакомимся.</em>
        </h1>
        <p className="page-description">
          Расскажите о вашем событии, любимых деталях и настроении. Начнём с
          короткого сообщения.
        </p>
      </section>
      <section className="container contact-section" id="contacts">
        <div className="contact-message">
          <Bow />
          <h2>
            Ваш праздник
            <br />
            начинается
            <br />
            <em>со слова «привет».</em>
          </h2>
          <Button to={orderHref()} external>
            Написать в Telegram
          </Button>
        </div>
        <div className="contact-list">
          <a href={site.telegram} target="_blank" rel="noopener noreferrer">
            <span>Telegram</span>
            <strong>@ochkowinx</strong>
            <small>Обсудить приглашение</small>
          </a>
          <a href={site.vk} target="_blank" rel="noopener noreferrer">
            <span>ВКонтакте</span>
            <strong>@ochkowinx</strong>
            <small>Написать в сообщество</small>
          </a>
          <a href={site.phoneHref}>
            <span>Телефон / MAX</span>
            <strong>{site.phone}</strong>
            <small>Позвонить или найти по номеру в MAX</small>
          </a>
        </div>
      </section>
      <FAQ full />
    </>
  );
}
