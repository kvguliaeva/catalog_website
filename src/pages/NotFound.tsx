import { Button } from "../components/ui";
import { href } from "../shared/config/site";

export function NotFound() {
  return (
    <section className="container empty-state not-found">
      <p className="eyebrow">Страница не найдена · 404</p>
      <h1>
        Кажется, мы
        <br />
        <em>немного разминулись.</em>
      </h1>
      <p>Вернёмся туда, где начинается вдохновение.</p>
      <Button to={href("catalog/")}>Открыть каталог</Button>
    </section>
  );
}
