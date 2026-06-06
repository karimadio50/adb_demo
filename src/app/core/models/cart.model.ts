import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
  unitPrice: number;
}

export interface PromoCode {
  code: string;
  discount: number; // percentage
  type: 'percent' | 'fixed';
  minOrder?: number;
  description: string;
  active?: boolean;
}

export interface Cart {
  items: CartItem[];
  promoCode?: PromoCode;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
}

export interface ShippingZone {
  id: string;
  name: string;
  description: string;
  cost: number;
  days: string;
}
