import type { Category } from "../domain/design";

export const categories: Category[] = [
  {
    id: "weddings",
    slug: "weddings",
    title: "Свадьбы",
    description: "Для начала вашей общей истории.",
    coverImage: "assets/catalog/wedding-example6-lilies-cover.png",
    sortOrder: 0,
  },
  {
    id: "birthdays",
    slug: "birthdays",
    title: "Дни рождения",
    description: "Для праздников, которые хочется запомнить.",
    coverImage: "assets/catalog/birthday-pearl-cover.jpg",
    sortOrder: 1,
  },
];
