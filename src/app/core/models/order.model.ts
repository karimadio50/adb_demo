import { CartItem } from './cart.model';

export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentMethod = 'orange-money' | 'mtn-momo' | 'moov-money' | 'wave' | 'card' | 'cash-on-delivery';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  brand: string;
  quantity: number;
  unitPrice: number;
  total: number;
  variant?: string;
}

export interface ShippingAddress {
  fullName: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  zone: string;
  country: string;
  instructions?: string;
}

export interface OrderTracking {
  status: OrderStatus;
  date: string;
  time: string;
  description: string;
  location?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  guestEmail?: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  status: OrderStatus;
  subtotal: number;
  shippingCost: number;
  discount: number;
  promoCode?: string;
  total: number;
  createdAt: string;
  updatedAt: string;
  tracking: OrderTracking[];
  notes?: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'En attente',
  paid: 'Payée',
  preparing: 'En préparation',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
  refunded: 'Remboursée'
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  'orange-money': 'Orange Money',
  'mtn-momo': 'MTN Mobile Money',
  'moov-money': 'Moov Money',
  'wave': 'Wave',
  'card': 'Carte Bancaire',
  'cash-on-delivery': 'Paiement à la livraison'
};
