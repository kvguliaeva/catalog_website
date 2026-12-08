import { catalog } from "../services/catalog";
import { href, imageSrc, money, site } from "../shared/config/site";
export const routes = [
  "",
  "catalog/",
  "services/",
  "about/",
  "faq/",
  ...catalog.list().map((d) => `designs/${d.slug}/`),
  "404/",
];
export function pageMetadata(path: string) {
  const design = path.startsWith("designs/")
    ? catalog.bySlug(path.split("/")[1])
    : undefined;
  const titles: Record<string, string> = {
    "": "Первое впечатление о вашем празднике",
    "catalog/": "Каталог сайтов-приглашений",
    "services/": "Услуги и стоимость",
    "about/": "О студии и процессе заказа",
    "faq/": "Вопросы и контакты",
    "404/": "Страница не найдена",
  };
  const descriptions: Record<string, string> = {
    "catalog/": `Выберите сайт-приглашение для свадьбы или дня рождения из коллекции WINX. ${catalog.list().length} дизайна, цены от ${money(Math.min(...catalog.list().map((d) => d.price)))}, реальные демоверсии и цветовые варианты.`,
    "services/":
      "Готовые сайты-приглашения, разработка по референсу и индивидуальный дизайн. Актуальные цены и дополнения WINX WEDDING STUDIO.",
    "about/":
      "Знакомство с WINX WEDDING STUDIO и процессом заказа сайта-приглашения: от выбора дизайна до готовой ссылки для гостей. Работаем без предоплаты.",
    "faq/":
      "Ответы на вопросы о сроках, оплате, изменениях дизайна и анкетах гостей. Контакты студии WINX: Telegram, ВКонтакте и телефон / MAX.",
  };
  return {
    title: `${design?.title || titles[path] || "Страница не найдена"} — ${site.name}`,
    description:
      design?.description ||
      descriptions[path] ||
      "Сайты-приглашения для свадеб, дней рождения и других событий. Готовые дизайны от 1 500 ₽, разработка по референсу и индивидуальный дизайн. WINX WEDDING STUDIO.",
    url: `${site.origin}${href(path)}`,
    image: `${site.origin}${imageSrc(design?.coverImage || "wedding-example6-lilies-cover.png", 1280)}`,
    noindex: !routes.includes(path) || path === "404/",
  };
}
