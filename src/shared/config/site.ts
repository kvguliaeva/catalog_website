export const site = {
  name: "WINX WEDDING STUDIO",
  base: import.meta.env.BASE_URL,
  origin: import.meta.env.VITE_SITE_ORIGIN || "https://kvguliaeva.github.io",
  telegram: "https://t.me/ochkowinx",
  vk: "https://vk.ru/ochkowinx",
  phone: "+7 952 320 90 36",
  phoneHref: "tel:+79523209036",
};

export const href = (path = "") => `${site.base}${path.replace(/^\//, "")}`;
export const money = (value: number) =>
  `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
export const imageName = (source: string) =>
  source
    .split("/")
    .pop()!
    .split("?")[0]
    .replace(/\.[^.]+$/, "");
export const imageSrc = (source: string, width: 640 | 1280 = 640) =>
  href(`media/${imageName(source)}-${width}.webp`);
export const orderHref = (title?: string) =>
  `${site.telegram}?text=${encodeURIComponent(title ? `Здравствуйте! Хотим выбрать дизайн «${title}» для нашего события. Расскажите, пожалуйста, о заказе.` : "Здравствуйте! Хотим обсудить сайт-приглашение для нашего события.")}`;
