import { catalog } from "../services/catalog";
import { href, orderHref, money } from "../shared/config/site";
import { DesignCard } from "../components/DesignCard";
import { Bow, Button, DesignImage, SectionHeading } from "../components/ui";
import { Formats } from "../components/Formats";
import { Process } from "../components/Process";
import { FAQ } from "../components/FAQ";
import { StudioCTA } from "../components/Footer";
import { countLabel } from "../features/catalog";

export function Home() {
  const hero = catalog.bySlug("lilies")!;
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="small-line" />
            Приглашения с вашим характером
          </p>
          <h1>
            Первое
            <br />
            <em>впечатление</em>
            <span className="hero-last-line">о вашем празднике.</span>
          </h1>
          <p className="hero-description">
            Сайты-приглашения для свадеб, дней рождения и других событий.
            Выберите дизайн, который вам по душе, — мы подготовим приглашение с
            учётом ваших пожеланий.
          </p>
          <div className="actions">
            <Button to={href("catalog/")}>Выбрать дизайн</Button>
            <Button to={orderHref()} variant="text" external>
              Обсудить свою идею
            </Button>
          </div>
          <p className="hero-note">
            Сначала знакомимся. Потом создаём. Без предоплаты.
          </p>
        </div>
        <figure className="hero-visual">
          <div className="hero-frame">
            <DesignImage
              source={hero.coverImage}
              title={hero.title}
              hero
              sizes="(max-width: 760px) 100vw, 48vw"
            />
          </div>
          <figcaption>
            <Bow className="hero-bow" />
            <div>
              <span>Из коллекции студии</span>
              <a href={href("designs/lilies/")}>
                <em>Lilies</em>
                <span>Свадебное приглашение</span>
              </a>
            </div>
            <span className="hero-design-price">{money(hero.price)}</span>
          </figcaption>
        </figure>
      </section>
      <div className="event-ribbon">
        <div className="container">
          <span>Свадьбы</span>
          <span aria-hidden="true">✳</span>
          <span>Дни рождения</span>
          <span aria-hidden="true">✳</span>
          <span>Ваши важные события</span>
        </div>
      </div>
      <section className="section container occasion-section">
        <div className="occasion-intro">
          <p className="eyebrow">Праздник начинается с приглашения</p>
          <h2>
            Особенный день.
            <br />
            <em>Ваше настроение.</em>
          </h2>
          <p>
            Тихая классика, романтичные детали или смелая вечеринка — найдите
            дизайн, в котором узнаете себя.
          </p>
        </div>
        <div className="occasion-links">
          {catalog.categories().map((c) => (
            <a
              className="occasion-link"
              href={href(`catalog/?category=${c.id}`)}
              aria-label={`Перейти в каталог: ${c.title}`}
              key={c.id}
            >
              <div className="occasion-image">
                <DesignImage
                  source={c.coverImage}
                  title={c.title}
                  sizes="160px"
                />
              </div>
              <div className="occasion-copy">
                <span className="eyebrow">
                  {countLabel(
                    catalog.list().filter((d) => d.categoryId === c.id).length,
                  )}
                </span>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <span className="occasion-action">Перейти в каталог</span>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="section container featured-section">
        <SectionHeading
          label="Выбор студии"
          title={
            <>
              Дизайны, в которые
              <br />
              <em>легко влюбиться.</em>
            </>
          }
          action={
            <Button to={href("catalog/")} variant="text">
              Весь каталог · {countLabel(catalog.list().length)}
            </Button>
          }
        />
        <div className="design-grid">
          {catalog.featured().map((d) => (
            <DesignCard key={d.id} design={d} />
          ))}
        </div>
      </section>
      <section className="possibilities-section">
        <div className="container possibilities-grid">
          <div className="possibilities-image">
            <DesignImage
              source={catalog.bySlug("quiet-classic")!.coverImage}
              title="Тихая классика"
              sizes="(max-width: 760px) 100vw, 45vw"
            />
            <a href={href("designs/quiet-classic/")} className="image-caption">
              «Тихая классика» · посмотреть дизайн
            </a>
          </div>
          <div className="possibilities-copy">
            <p className="eyebrow">Красиво. Удобно. Всё в одном месте.</p>
            <h2>
              Больше, чем
              <br />
              <em>дата и место.</em>
            </h2>
            <p>
              Приглашение собирает всё важное о вашем дне в одну ссылку. Его
              приятно открыть — и удобно сохранить.
            </p>
            <ul className="feature-list">
              <li>
                <span>Программа праздника</span>
                <small>Время и события дня</small>
              </li>
              <li>
                <span>Локация и маршрут</span>
                <small>Адрес, который легко найти</small>
              </li>
              <li>
                <span>Дресс-код и пожелания</span>
                <small>Детали для ваших гостей</small>
              </li>
              <li>
                <span>Анкета и фотографии</span>
                <small>Ближе к вашей истории</small>
              </li>
            </ul>
            <p className="small-copy">
              Состав блоков согласуем для вашего приглашения. Музыка доступна
              дополнительно за 300 ₽.
            </p>
          </div>
        </div>
      </section>
      <Formats />
      <Process />
      <FAQ />
      <StudioCTA />
    </>
  );
}
