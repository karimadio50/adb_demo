import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { OrderService } from '../../core/services/order.service';
import { Order, OrderStatus, PaymentMethod } from '../../core/models/order.model';
import { CurrencyFcfaPipe } from '../../shared/pipes/currency-fcfa.pipe';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyFcfaPipe],
  templateUrl: './order-confirmation.component.html',
  styleUrl: './order-confirmation.component.css',
})
export class OrderConfirmationComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  order = signal<Order | null>(null);

  ngOnInit(): void {
    const orderNum = this.route.snapshot.paramMap.get('orderNumber');
    if (orderNum) {
      this.order.set(this.orderService.getByOrderNumber(orderNum) ?? null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getStatusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending: 'En attente',
      paid: 'Payée',
      preparing: 'En cours de préparation',
      shipped: 'Expédiée',
      delivered: 'Livrée',
      cancelled: 'Annulée',
      refunded: 'Remboursée',
    };
    return labels[status];
  }

  getPaymentMethodLabel(method: PaymentMethod): string {
    const labels: Record<PaymentMethod, string> = {
      'orange-money': 'Orange Money',
      'mtn-momo': 'MTN MoMo',
      'wave': 'Wave',
      'moov-money': 'Moov Money',
      'card': 'Carte Bancaire',
      'cash-on-delivery': 'À la livraison',
    };
    return labels[method];
  }
}
