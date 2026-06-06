import { Component, signal, HostListener, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { ProductService } from '../../../core/services/product.service';
import { CurrencyFcfaPipe } from '../../pipes/currency-fcfa.pipe';
import { ProductCategory } from '../../../core/models/product.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule, CurrencyFcfaPipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  protected cart = inject(CartService);
  protected auth = inject(AuthService);
  protected wishlist = inject(WishlistService);
  private productService = inject(ProductService);
  private router = inject(Router);

  searchQuery = '';
  searchResults = signal<any[]>([]);
  searchOpen = signal(false);
  miniCartOpen = signal(false);
  mobileMenuOpen = signal(false);
  megaMenuOpen = signal(false);
  isScrolled = signal(false);

  categories = [
    { id: 'savons' as ProductCategory, name: 'Savons', icon: '🧼', count: 0 },
    { id: 'huiles' as ProductCategory, name: 'Huiles de Soin', icon: '🌿', count: 0 },
    { id: 'pomades' as ProductCategory, name: 'Pomades & Crèmes', icon: '🫙', count: 0 },
    { id: 'parfums' as ProductCategory, name: 'Parfums', icon: '🌸', count: 0 },
    { id: 'soins' as ProductCategory, name: 'Soins & Beauté', icon: '✨', count: 0 },
  ];

  ngOnInit(): void {
    const cats = this.productService.getCategories();
    this.categories = this.categories.map(c => ({
      ...c,
      count: cats.find(x => x.id === c.id)?.count ?? 0,
    }));
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.search-bar')) {
      this.searchResults.set([]);
    }
  }

  onSearchInput(): void {
    if (this.searchQuery.trim().length > 1) {
      this.searchResults.set(this.productService.search(this.searchQuery));
    } else {
      this.searchResults.set([]);
    }
  }

  doSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/boutique'], { queryParams: { search: this.searchQuery } });
      this.searchResults.set([]);
      this.searchOpen.set(false);
    }
  }

  toggleSearch(): void { this.searchOpen.update(v => !v); }
  closeSearch(): void { this.searchOpen.set(false); this.searchResults.set([]); }

  toggleMiniCart(): void { this.miniCartOpen.update(v => !v); this.mobileMenuOpen.set(false); }
  closeMiniCart(): void { this.miniCartOpen.set(false); }

  toggleMobileMenu(): void { this.mobileMenuOpen.update(v => !v); this.miniCartOpen.set(false); }
  closeMobileMenu(): void { this.mobileMenuOpen.set(false); }

  openMegaMenu(): void { this.megaMenuOpen.set(true); }
  closeMegaMenu(): void { this.megaMenuOpen.set(false); }

  removeFromCart(productId: string): void { this.cart.removeFromCart(productId); }

  logout(): void { this.auth.logout(); this.router.navigate(['/']); }
}
