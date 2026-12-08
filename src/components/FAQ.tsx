import { faq } from "../data/studio";
import { href } from "../shared/config/site";
import { Button } from "./ui";

export function FAQ({ full = false }: { full?: boolean }) {
  return (
    <section className="section container faq-section">
      <div className="faq-aside">
        <p className="eyebrow">Всё, что хочется уточнить</p>
        <h2>
          Небольшие
          <br />
          <em>подробности.</em>
        </h2>
        <p>
          Чтобы выбирать приглашение
          <br />
          было легко и спокойно.
        </p>
        {!full && (
          <Button to={href("faq/")} variant="text">
            Все вопросы и контакты
          </Button>
        )}
      </div>
      <div className="faq-list">
        {(full ? faq : faq.slice(0, 4)).map((f) => (
          <details key={f.question}>
            <summary>
              {f.question}
              <span aria-hidden="true" className="faq-plus" />
            </summary>
            <div className="faq-answer">
              <p>{f.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
