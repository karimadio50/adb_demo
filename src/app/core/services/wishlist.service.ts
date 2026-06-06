import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from './product.service';
import { MOCK_USER } from '../../data/mock-data';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private ids = signal<string[]>(this.loadFromStorage());
  readonly count = computed(() => this.ids().length);

  constructor(private productService: ProductService) {}

  getIds(): string[] { return this.ids(); }

  getProducts(): Product[] {
    return this.productService.getByIds(this.ids());
  }

  isInWishlist(productId: string): boolean {
    return this.ids().includes(productId);
  }

  toggle(productId: string): boolean {
    const current = this.ids();
    if (current.includes(productId)) {
      this.ids.set(current.filter(id => id !== productId));
      this.save();
      return false; // removed
    } else {
      this.ids.set([...current, productId]);
      this.save();
      return true; // added
    }
  }

  add(productId: string): void {
    if (!this.isInWishlist(productId)) {
      this.ids.update(ids => [...ids, productId]);
      this.save();
    }
  }

  remove(productId: string): void {
    this.ids.update(ids => ids.filter(id => id !== productId));
    this.save();
  }

  clear(): void {
    this.ids.set([]);
    this.save();
  }

  private save(): void {
    try { localStorage.setItem('adb_wishlist', JSON.stringify(this.ids())); } catch {}
  }

  private loadFromStorage(): string[] {
    try {
      const data = localStorage.getItem('adb_wishlist');
      return data ? JSON.parse(data) : MOCK_USER.wishlistIds;
    } catch { return []; }
  }
}
