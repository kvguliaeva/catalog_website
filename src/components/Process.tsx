import { steps } from "../data/studio";
import { SectionHeading } from "./ui";

export function Process() {
  return (
    <section className="section container process-section" id="process">
      <SectionHeading
        label="От идеи до готовой ссылки"
        title={
          <>
            Приглашать — <em>легко.</em>
          </>
        }
      >
        Четыре шага, и ваши гости узнают о празднике.
      </SectionHeading>
      <ol className="process-list">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="step-number">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
