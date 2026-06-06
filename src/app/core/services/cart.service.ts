import { Injectable, signal, computed } from '@angular/core';
import { Cart, CartItem, PromoCode, ShippingZone } from '../models/cart.model';
import { Product } from '../models/product.model';
import { PROMO_CODES, SHIPPING_ZONES } from '../../data/mock-data';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>(this.loadFromStorage());
  private appliedPromo = signal<PromoCode | null>(null);
  private selectedShippingZone = signal<ShippingZone>(SHIPPING_ZONES[0]);

  // Computed signals
  readonly itemCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));
  readonly discount = computed(() => {
    const promo = this.appliedPromo();
    const sub = this.subtotal();
    if (!promo) return 0;
    if (promo.type === 'percent') return Math.round(sub * promo.discount / 100);
    return Math.min(promo.discount, sub);
  });
  readonly shippingCost = computed(() => this.selectedShippingZone().cost);
  readonly total = computed(() => this.subtotal() - this.discount() + this.shippingCost());
  readonly cart = computed<Cart>(() => ({
    items: this.items(),
    promoCode: this.appliedPromo() ?? undefined,
    subtotal: this.subtotal(),
    discount: this.discount(),
    shippingCost: this.shippingCost(),
    total: this.total(),
  }));

  getItems(): CartItem[] { return this.items(); }
  getPromo(): PromoCode | null { return this.appliedPromo(); }
  getShippingZone(): ShippingZone { return this.selectedShippingZone(); }
  getShippingZones(): ShippingZone[] { return SHIPPING_ZONES; }

  addToCart(product: Product, quantity = 1, variant?: string): void {
    const currentItems = this.items();
    const existingIndex = currentItems.findIndex(i => i.product.id === product.id && i.selectedVariant === variant);

    if (existingIndex >= 0) {
      const updated = [...currentItems];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
      };
      this.items.set(updated);
    } else {
      this.items.set([...currentItems, {
        product,
        quantity,
        selectedVariant: variant,
        unitPrice: product.price,
      }]);
    }
    this.saveToStorage();
  }

  removeFromCart(productId: string, variant?: string): void {
    this.items.set(this.items().filter(i => !(i.product.id === productId && i.selectedVariant === variant)));
    this.saveToStorage();
  }

  updateQuantity(productId: string, quantity: number, variant?: string): void {
    if (quantity <= 0) { this.removeFromCart(productId, variant); return; }
    const updated = this.items().map(i =>
      i.product.id === productId && i.selectedVariant === variant ? { ...i, quantity } : i
    );
    this.items.set(updated);
    this.saveToStorage();
  }

  applyPromoCode(code: string): { success: boolean; message: string } {
    const promo = PROMO_CODES.find(p => p.code.toUpperCase() === code.toUpperCase());
    if (!promo) return { success: false, message: 'Code promo invalide ou expiré.' };
    if (promo.minOrder && this.subtotal() < promo.minOrder) {
      return { success: false, message: `Commande minimum de ${promo.minOrder.toLocaleString('fr-FR')} FCFA requis.` };
    }
    this.appliedPromo.set(promo);
    return { success: true, message: `Code "${promo.code}" appliqué : ${promo.description}` };
  }

  removePromoCode(): void { this.appliedPromo.set(null); }

  setShippingZone(zone: ShippingZone): void { this.selectedShippingZone.set(zone); }

  clearCart(): void {
    this.items.set([]);
    this.appliedPromo.set(null);
    this.saveToStorage();
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem('adb_cart', JSON.stringify(this.items()));
    } catch {}
  }

  private loadFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem('adb_cart');
      return data ? JSON.parse(data) : [];
    } catch { return []; }
  }
}
