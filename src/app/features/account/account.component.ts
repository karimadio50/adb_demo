import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { ProductService } from '../../core/services/product.service';
import { Order, OrderStatus } from '../../core/models/order.model';
import { Product } from '../../core/models/product.model';
import { CurrencyFcfaPipe } from '../../shared/pipes/currency-fcfa.pipe';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyFcfaPipe, ProductCardComponent],
  templateUrl: './account.component.html',
  styleUrl: './account.component.css',
})
export class AccountComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private wishlistService = inject(WishlistService);
  private productService = inject(ProductService);

  activeTab = signal<'dashboard' | 'orders' | 'wishlist' | 'settings'>('dashboard');
  user = this.auth.user;
  isAdmin = computed(() => this.user()?.role === 'admin');

  orders = signal<Order[]>([]);
  wishlistItems = signal<Product[]>([]);

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/connexion'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    // Set active tab based on route
    const path = this.route.snapshot.url.map(segment => segment.path).join('/');
    if (path.includes('commandes')) {
      this.activeTab.set('orders');
    } else if (path.includes('favoris')) {
      this.activeTab.set('wishlist');
    }

    this.loadOrders();
    this.loadWishlist();
  }

  loadOrders(): void {
    const userId = this.user()?.id;
    if (userId) {
      this.orders.set(this.orderService.getForUser(userId));
    }
  }

  loadWishlist(): void {
    const ids = this.wishlistService.getIds();
    const products = ids.map(id => this.productService.getById(id)).filter((p): p is Product => !!p);
    this.wishlistItems.set(products);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }

  getStatusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending: 'En attente',
      paid: 'Payée',
      preparing: 'Préparation',
      shipped: 'Expédiée',
      delivered: 'Livrée',
      cancelled: 'Annulée',
      refunded: 'Remboursée',
    };
    return labels[status];
  }
}
