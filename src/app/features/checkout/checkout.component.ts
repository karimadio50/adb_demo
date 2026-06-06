import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentMethod, ShippingAddress } from '../../core/models/order.model';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { CurrencyFcfaPipe } from '../../shared/pipes/currency-fcfa.pipe';
import { NgTemplateOutlet } from '@angular/common';

type CheckoutStep = 'livraison' | 'paiement' | 'confirmation';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, CurrencyFcfaPipe, NgTemplateOutlet],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent {
  cart = inject(CartService);
  private orderService = inject(OrderService);
  private auth = inject(AuthService);
  private router = inject(Router);

  currentStep = signal<CheckoutStep>('livraison');
  isProcessing = signal(false);

  address: ShippingAddress = {
    fullName: '',
    firstName: this.auth.user()?.firstName ?? '',
    lastName: this.auth.user()?.lastName ?? '',
    email: this.auth.user()?.email ?? '',
    phone: this.auth.user()?.phone ?? '',
    address: '',
    city: 'Abidjan',
    zone: '',
    country: 'Côte d\'Ivoire',
  };

  selectedPayment = signal<PaymentMethod>('orange-money');

  paymentMethods: { id: PaymentMethod; label: string; icon: string; color: string }[] = [
    { id: 'orange-money', label: 'Orange Money', icon: 'fab fa-circle', color: '#FF6600' },
    { id: 'mtn-momo', label: 'MTN Mobile Money', icon: 'fab fa-circle', color: '#FFD700' },
    { id: 'wave', label: 'Wave', icon: 'fab fa-circle', color: '#0096DC' },
    { id: 'moov-money', label: 'Moov Money', icon: 'fab fa-circle', color: '#6F2D91' },
    { id: 'cash-on-delivery', label: 'Paiement à la livraison', icon: 'fas fa-money-bill-wave', color: '#059669' },
  ];

  districts = ['Cocody', 'Plateau', 'Marcory', 'Treichville', 'Yopougon', 'Abobo', 'Adjamé', 'Attécoubé', 'Port-Bouët', 'Koumassi'];

  get subtotal() { return this.cart.subtotal(); }
  get discount() { return this.cart.discount(); }
  get shippingCost() { return this.subtotal >= 25000 ? 0 : 1000; }
  get total() { return this.subtotal - this.discount + this.shippingCost; }

  goToStep(step: CheckoutStep): void {
    this.currentStep.set(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  submitAddress(): void {
    if (this.addressValid()) this.goToStep('paiement');
  }

  addressValid(): boolean {
    const a = this.address;
    return !!(a.firstName && a.lastName && a.email && a.phone && a.address && a.zone);
  }

  placeOrder(): void {
    if (this.isProcessing()) return;
    this.isProcessing.set(true);

    // Ensure fullName is set
    this.address.fullName = `${this.address.firstName} ${this.address.lastName}`.trim();

    setTimeout(() => {
      const order = this.orderService.placeOrder(
        this.cart.getItems(),
        this.address,
        this.selectedPayment(),
        this.subtotal,
        this.shippingCost,
        this.discount,
        this.cart.getPromo()?.code ?? undefined,
      );
      this.cart.clearCart();
      this.router.navigate(['/confirmation', order.orderNumber]);
    }, 1500);
  }
}
