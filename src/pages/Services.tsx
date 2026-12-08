import { Formats } from "../components/Formats";
import { StudioCTA } from "../components/Footer";
import { Breadcrumbs } from "../components/ui";
import { extras } from "../data/studio";

export function Services() {
  return (
    <>
      <section className="container page-intro">
        <Breadcrumbs title="Услуги" />
        <p className="eyebrow">От готового дизайна до вашей идеи</p>
        <h1>
          Создадим то,
          <br />
          что вам <em>по душе.</em>
        </h1>
        <p className="page-description">
          Выберите удобный формат. Мы обсудим ваши пожелания, согласуем объём
          работы и бережно соберём детали в одно приглашение.
        </p>
      </section>
      <Formats />
      <section className="section container extras-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Маленькие детали большого дня</p>
            <h2>
              Красивые <em>дополнения.</em>
            </h2>
            <p className="section-intro">
              Дополнительные услуги согласуются отдельно.
              <br />
              Стоимость готового дизайна указана в каталоге.
            </p>
          </div>
        </div>
        <div className="extras-list">
          {extras.map((e) => (
            <article key={e.title}>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              <strong>{e.price}</strong>
            </article>
          ))}
        </div>
      </section>
      <StudioCTA />
    </>
  );
}
