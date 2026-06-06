import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService, ProductFilter, SortOption } from '../../core/services/product.service';
import { Product, ProductCategory } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [RouterLink, FormsModule, ProductCardComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  filters: ProductFilter = {};
  sortBy: SortOption = 'default';
  viewMode = signal<'grid' | 'list'>('grid');
  sidebarOpen = signal(false);
  currentPage = signal(1);
  readonly itemsPerPage = 12;

  minPrice: number | undefined;
  maxPrice: number | undefined;
  searchQuery = signal('');

  priceRanges = [
    { label: '< 5 000', min: 0, max: 5000 },
    { label: '5 000 – 10 000', min: 5000, max: 10000 },
    { label: '10 000 – 20 000', min: 10000, max: 20000 },
    { label: '> 20 000', min: 20000, max: 100000 },
  ];

  categoryOptions: any[] = [];
  brands: string[] = [];

  filteredProducts = signal<Product[]>([]);
  totalCount = computed(() => this.productService.getAll().length);

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return this.filteredProducts().slice(start, start + this.itemsPerPage);
  });

  totalPages = computed(() =>
    Math.ceil(this.filteredProducts().length / this.itemsPerPage)
  );

  pageNumbers = computed(() => {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages(); i++) pages.push(i);
    return pages;
  });

  activeCategory = computed(() => this.filters.category);

  hasActiveFilters = computed(() =>
    !!(this.filters.category || this.filters.brand || this.filters.badge || this.minPrice || this.maxPrice)
  );

  activeFilterCount = computed(() =>
    [this.filters.category, this.filters.brand, this.filters.badge, this.minPrice, this.maxPrice].filter(Boolean).length
  );

  ngOnInit(): void {
    this.categoryOptions = this.productService.getCategories();
    this.brands = this.productService.getBrands();

    this.route.queryParams.subscribe(params => {
      this.filters = {};
      if (params['categorie']) this.filters.category = params['categorie'] as ProductCategory;
      if (params['brand']) this.filters.brand = params['brand'];
      if (params['badge']) this.filters.badge = params['badge'];
      if (params['search']) this.searchQuery.set(params['search']);
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let products = this.productService.getAll();
    if (this.searchQuery()) products = this.productService.search(this.searchQuery());
    products = this.productService.filter(products, {
      ...this.filters,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
    });
    products = this.productService.sort(products, this.sortBy);
    this.filteredProducts.set(products);
    this.currentPage.set(1);
  }

  applySort(): void { this.applyFilters(); }
  applyPriceFilter(): void { this.applyFilters(); }

  setCategory(cat: ProductCategory | null): void {
    this.filters = { ...this.filters, category: cat ?? undefined };
    this.applyFilters();
  }

  setBrand(brand: string | null): void {
    this.filters = { ...this.filters, brand: brand ?? undefined };
    this.applyFilters();
  }

  setBadge(badge: string | null): void {
    this.filters = { ...this.filters, badge: badge ?? undefined };
    this.applyFilters();
  }

  setQuickPriceRange(min: number, max: number): void {
    this.minPrice = min;
    this.maxPrice = max;
    this.applyFilters();
  }

  removeFilter(key: keyof ProductFilter): void {
    this.filters = { ...this.filters, [key]: undefined };
    this.applyFilters();
  }

  clearAllFilters(): void {
    this.filters = {};
    this.minPrice = undefined;
    this.maxPrice = undefined;
    this.searchQuery.set('');
    this.sortBy = 'default';
    this.applyFilters();
  }

  clearSearch(): void { this.searchQuery.set(''); this.applyFilters(); }

  toggleSidebar(): void { this.sidebarOpen.update(v => !v); }
  closeSidebar(): void { this.sidebarOpen.set(false); }
  setView(mode: 'grid' | 'list'): void { this.viewMode.set(mode); }

  goToPage(page: number): void {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getCategoryLabel(cat: ProductCategory): string {
    return this.productService.getCategoryLabel(cat);
  }

  getBadgeLabel(badge: string): string {
    const labels: Record<string, string> = {
      bestseller: '⭐ Best-sellers',
      new: '✨ Nouveautés',
      promo: '🔥 Promotions',
    };
    return labels[badge] ?? badge;
  }
}
