import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { ProductService } from '../../core/services/product.service';
import { Order, OrderStatus, PaymentMethod } from '../../core/models/order.model';
import { ProductCategory } from '../../core/models/product.model';
import { CurrencyFcfaPipe } from '../../shared/pipes/currency-fcfa.pipe';

type AdminTab = 'dashboard' | 'orders' | 'products' | 'customers';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule, CurrencyFcfaPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private orderService = inject(OrderService);
  private productService = inject(ProductService);

  activeTab = signal<AdminTab>('dashboard');
  sidebarOpen = signal(false);

  allOrders = computed(() => this.orderService.getAll());
  allProducts = computed(() => this.productService.getAll());
  
  pendingOrdersCount = computed(() => 
    this.allOrders().filter(o => o.status === 'pending').length
  );
  
  totalRevenue = computed(() => 
    this.allOrders()
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, order) => sum + order.total, 0)
  );

  ngOnInit(): void {
    const user = this.auth.user();
    if (!user || user.role !== 'admin') {
      this.router.navigate(['/']);
    }
  }

  setTab(tab: AdminTab): void {
    this.activeTab.set(tab);
    if (window.innerWidth <= 768) {
      this.sidebarOpen.set(false);
    }
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    this.orderService.updateStatus(orderId, status);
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

  getPaymentLabel(method: PaymentMethod): string {
    const labels: Record<PaymentMethod, string> = {
      'orange-money': 'Orange Money',
      'mtn-momo': 'MTN MoMo',
      'wave': 'Wave',
      'moov-money': 'Moov Money',
      'card': 'Carte Bancaire',
      'cash-on-delivery': 'Espèces (Livraison)',
    };
    return labels[method];
  }

  getCategoryLabel(cat: ProductCategory): string {
    return this.productService.getCategoryLabel(cat);
  }
}
