import { Injectable, signal } from '@angular/core';
import { Order, OrderStatus } from '../models/order.model';
import { CartItem } from '../models/cart.model';
import { ShippingAddress, PaymentMethod } from '../models/order.model';
import { MOCK_ORDERS } from '../../data/mock-data';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private orders = signal<Order[]>(MOCK_ORDERS);

  getAll(): Order[] { return this.orders(); }

  getById(id: string): Order | undefined {
    return this.orders().find(o => o.id === id);
  }

  getByOrderNumber(num: string): Order | undefined {
    return this.orders().find(o => o.orderNumber === num);
  }

  getForUser(userId: string): Order[] {
    return this.orders().filter(o => o.userId === userId);
  }

  placeOrder(
    items: CartItem[],
    address: ShippingAddress,
    payment: PaymentMethod,
    subtotal: number,
    shippingCost: number,
    discount: number,
    promoCode?: string
  ): Order {
    const orderNumber = `ADB-2026-${String(this.orders().length + 1).padStart(4, '0')}`;
    const now = new Date();
    const order: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      items: items.map(i => ({
        productId: i.product.id,
        productName: i.product.name,
        productImage: i.product.images[0],
        brand: i.product.brand,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        total: i.unitPrice * i.quantity,
        variant: i.selectedVariant,
      })),
      shippingAddress: address,
      paymentMethod: payment,
      status: 'paid',
      subtotal,
      shippingCost,
      discount,
      promoCode,
      total: subtotal - discount + shippingCost,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      tracking: [
        { status: 'pending', date: now.toLocaleDateString('fr-FR'), time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), description: 'Commande reçue' },
        { status: 'paid', date: now.toLocaleDateString('fr-FR'), time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), description: `Paiement ${this.getPaymentLabel(payment)} confirmé` },
      ],
    };
    this.orders.update(orders => [order, ...orders]);
    return order;
  }

  updateStatus(orderId: string, status: OrderStatus, description?: string): void {
    this.orders.update(orders => orders.map(o => {
      if (o.id !== orderId) return o;
      const now = new Date();
      return {
        ...o,
        status,
        updatedAt: now.toISOString(),
        tracking: [...o.tracking, {
          status,
          date: now.toLocaleDateString('fr-FR'),
          time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          description: description || this.getStatusDescription(status),
        }],
      };
    }));
  }

  private getStatusDescription(status: OrderStatus): string {
    const descs: Record<OrderStatus, string> = {
      pending: 'Commande en attente',
      paid: 'Paiement confirmé',
      preparing: 'Commande en cours de préparation',
      shipped: 'Commande expédiée',
      delivered: 'Commande livrée avec succès',
      cancelled: 'Commande annulée',
      refunded: 'Remboursement effectué',
    };
    return descs[status];
  }

  private getPaymentLabel(method: PaymentMethod): string {
    const labels: Record<PaymentMethod, string> = {
      'orange-money': 'Orange Money',
      'mtn-momo': 'MTN Mobile Money',
      'moov-money': 'Moov Money',
      'wave': 'Wave',
      'card': 'Carte Bancaire',
      'cash-on-delivery': 'Paiement à la livraison',
    };
    return labels[method];
  }
}
