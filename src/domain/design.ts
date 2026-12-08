export interface ColorVariant {
  name: string;
  url: string;
  color: string;
  textColor?: string;
}

export interface Design {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  category: string;
  format: string;
  mood: string;
  description?: string;
  price: number;
  priceNote?: string;
  currency: string;
  coverImage: string;
  previewImages: string[];
  previewDesktop?: string;
  previewMobile?: string;
  demoUrl?: string;
  tags: string[];
  palette: string[];
  colorVariants: ColorVariant[];
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  sortOrder: number;
}
