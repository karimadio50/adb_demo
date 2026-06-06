import { Component, Input, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { CurrencyFcfaPipe } from '../../pipes/currency-fcfa.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyFcfaPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  private cart = inject(CartService);
  private wishlist = inject(WishlistService);

  justAdded = signal(false);

  isInWishlist = computed(() => this.wishlist.isInWishlist(this.product.id));

  getBadgeLabel(badge: string): string {
    const labels: Record<string, string> = {
      new: 'Nouveau',
      promo: 'Promo',
      bestseller: 'Best-seller',
      rupture: 'Rupture',
    };
    return labels[badge] ?? badge;
  }

  getStars(): string[] {
    const stars: string[] = [];
    const rating = this.product.rating;
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) stars.push('fas fa-star');
      else if (i - rating < 1) stars.push('fas fa-star-half-alt');
      else stars.push('far fa-star');
    }
    return stars;
  }

  addToCart(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    if (this.product.stock === 0) return;
    this.cart.addToCart(this.product, 1);
    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 2000);
  }

  toggleWishlist(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.wishlist.toggle(this.product.id);
  }
}
