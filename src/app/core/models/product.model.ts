export interface ProductVariant {
  id: string;
  name: string;
  price?: number;
  stock: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
  verified: boolean;
}

export type ProductBadge = 'new' | 'promo' | 'bestseller' | 'rupture';
export type ProductCategory = 'savons' | 'huiles' | 'pomades' | 'parfums' | 'soins';
export type SkinType = 'tous' | 'sec' | 'gras' | 'mixte' | 'sensible' | 'normal';

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: ProductCategory;
  subCategory?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[];
  description: string;
  ingredients?: string;
  usage?: string;
  benefits?: string[];
  skinType?: SkinType[];
  variants?: ProductVariant[];
  rating: number;
  reviewCount: number;
  reviews?: ProductReview[];
  stock: number;
  badges?: ProductBadge[];
  weight?: string;
  volume?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  tags?: string[];
  relatedProductIds?: string[];
}
