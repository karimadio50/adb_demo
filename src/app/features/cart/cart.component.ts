import { Component, signal, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { CurrencyFcfaPipe } from '../../shared/pipes/currency-fcfa.pipe';
import { PROMO_CODES } from '../../data/mock-data';
import { PromoCode } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, FormsModule, CurrencyFcfaPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  cart = inject(CartService);

  promoCode = '';
  appliedPromo = signal<PromoCode | null>(null);
  promoError = signal<string | null>(null);

  get shippingCost(): number {
    return this.cart.subtotal() >= 25000 ? 0 : 1000;
  }

  totalWithShipping = computed(() =>
    this.cart.subtotal() - this.cart.discount() + this.shippingCost
  );

  increase(productId: string): void { this.cart.updateQuantity(productId, 1); }
  decrease(productId: string): void { this.cart.updateQuantity(productId, -1); }
  remove(productId: string): void { this.cart.removeFromCart(productId); }
  clearCart(): void { this.cart.clearCart(); }

  applyPromo(): void {
    this.promoError.set(null);
    const code = this.promoCode.trim().toUpperCase();
    const promo = PROMO_CODES.find(p => p.code === code && p.active);
    if (!promo) {
      this.promoError.set('Code invalide ou expiré.');
      return;
    }
    if (promo.minOrder !== undefined && this.cart.subtotal() < promo.minOrder) {
      this.promoError.set(`Ce code nécessite un minimum de ${promo.minOrder.toLocaleString('fr-FR')} FCFA.`);
      return;
    }
    this.appliedPromo.set(promo);
    this.cart.applyPromoCode(promo.code);
    this.promoCode = '';
  }

  removePromo(): void {
    this.appliedPromo.set(null);
    this.cart.removePromoCode();
  }
}
