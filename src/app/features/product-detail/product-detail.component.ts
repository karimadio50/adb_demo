import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { Product, ProductVariant } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { CurrencyFcfaPipe } from '../../shared/pipes/currency-fcfa.pipe';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, ProductCardComponent, CurrencyFcfaPipe],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cart = inject(CartService);
  private wishlist = inject(WishlistService);
  private titleService = inject(Title);
  private meta = inject(Meta);

  product: Product | undefined;
  relatedProducts: Product[] = [];

  selectedImageIndex = signal(0);
  selectedVariant = signal<string | null>(null);
  quantity = signal(1);
  justAdded = signal(false);
  openTab = signal<string | null>(null);

  selectedImage = computed(() => this.product?.images[this.selectedImageIndex()] ?? '');
  isInWishlist = computed(() => this.product ? this.wishlist.isInWishlist(this.product.id) : false);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.product = this.productService.getBySlug(slug);
        if (this.product) {
          this.titleService.setTitle(`${this.product.name} — ADB Services`);
          this.meta.updateTag({ name: 'description', content: this.product.description });
          this.relatedProducts = this.productService.getRelated(this.product);
          // Pre-select first in-stock variant
          const firstVariant = this.product.variants?.find(v => v.stock > 0);
          if (firstVariant) this.selectedVariant.set(firstVariant.name);
        }
        this.selectedImageIndex.set(0);
        this.quantity.set(1);
      }
    });
  }

  selectImage(index: number): void { this.selectedImageIndex.set(index); }

  selectVariant(variant: ProductVariant): void {
    if (variant.stock > 0) this.selectedVariant.set(variant.name);
  }

  increaseQty(): void {
    if (this.product && this.quantity() < this.product.stock) {
      this.quantity.update(q => q + 1);
    }
  }

  decreaseQty(): void {
    if (this.quantity() > 1) this.quantity.update(q => q - 1);
  }

  addToCart(): void {
    if (!this.product || this.product.stock === 0) return;
    this.cart.addToCart(this.product, this.quantity(), this.selectedVariant() ?? undefined);
    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 2500);
  }

  toggleWishlist(): void {
    if (this.product) this.wishlist.toggle(this.product.id);
  }

  toggleTab(tab: string): void {
    this.openTab.set(this.openTab() === tab ? null : tab);
  }

  getBadgeLabel(badge: string): string {
    const labels: Record<string, string> = {
      new: 'Nouveau', promo: 'Promo', bestseller: 'Best-seller',
    };
    return labels[badge] ?? badge;
  }

  getStars(): string[] {
    const stars: string[] = [];
    const rating = this.product?.rating ?? 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) stars.push('fas fa-star');
      else if (i - rating < 1) stars.push('fas fa-star-half-alt');
      else stars.push('far fa-star');
    }
    return stars;
  }

  getWhatsAppLink(): string {
    const name = this.product?.name ?? '';
    const msg = encodeURIComponent(`Bonjour ADB Services ! Je souhaite commander : ${name}. Pouvez-vous m'aider ?`);
    return `https://wa.me/2252700000000?text=${msg}`;
  }

  shareProduct(): void {
    if (navigator.share && this.product) {
      navigator.share({ title: this.product.name, url: window.location.href });
    } else {
      navigator.clipboard?.writeText(window.location.href);
    }
  }
}
