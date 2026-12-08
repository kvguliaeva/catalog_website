import { Bow, Breadcrumbs, Button } from "../components/ui";
import { Process } from "../components/Process";
import { StudioCTA } from "../components/Footer";
import { href } from "../shared/config/site";

export function About() {
  return (
    <>
      <section className="container page-intro about-intro">
        <Breadcrumbs title="О студии" />
        <p className="eyebrow">WINX WEDDING STUDIO</p>
        <h1>
          Внимание к деталям.
          <br />
          <em>Тепло к вашей истории.</em>
        </h1>
        <p className="page-description">
          Мы создаём персональные сайты-приглашения для свадеб, дней рождения и
          других событий. Соединяем эстетику с удобством, чтобы важное было
          красиво.
        </p>
      </section>
      <section className="container studio-story">
        <div className="studio-manifesto">
          <Bow />
          <blockquote>
            «Красивое начинается
            <br />с внимания
            <br />
            <em>к вашему.»</em>
          </blockquote>
          <p>WINX WEDDING STUDIO</p>
        </div>
        <div className="studio-story-copy">
          <p className="eyebrow">Кто стоит за студией</p>
          <h2>
            Знакомьтесь,
            <br />
            <em>Ксюша.</em>
          </h2>
          <p>
            Создатель WINX. В основе студии — интерес к разработке, любовь к
            красивым деталям и желание делать что-то своё.
          </p>
          <p>
            Мы помогаем выбрать подходящий дизайн, объясняем каждый шаг и
            обсуждаем пожелания до того, как приступить к работе.
          </p>
          <p>
            Основное направление — свадьбы. Но поводов собраться вместе гораздо
            больше: поэтому в коллекции есть и приглашения на дни рождения и
            юбилеи.
          </p>
          <Button to={href("catalog/")} variant="text">
            Познакомиться с коллекцией
          </Button>
        </div>
      </section>
      <Process />
      <section className="container section agreement-section">
        <p className="eyebrow">Спокойный процесс</p>
        <h2>
          Сначала — <em>ваше «нравится».</em>
        </h2>
        <p>
          Мы работаем без предоплаты. Сначала вы увидите персональную
          демонстрационную версию и проверите все детали. После согласования и
          оплаты получите готовую ссылку для гостей.
        </p>
        <p>
          Демонстрационная ссылка нужна только для просмотра. Для приглашения
          гостей используйте финальную ссылку, которую мы передадим после
          оплаты.
        </p>
        <Button to={href("faq/")} variant="text">
          Подробнее об условиях
        </Button>
      </section>
      <StudioCTA />
    </>
  );
}
