import { Injectable, signal, computed } from '@angular/core';
import { Product, ProductCategory } from '../models/product.model';
import { PRODUCTS } from '../../data/mock-data';

export interface ProductFilter {
  category?: ProductCategory;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  skinType?: string;
  badge?: string;
  search?: string;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'popular';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly allProducts = PRODUCTS;

  getAll(): Product[] {
    return this.allProducts;
  }

  getById(id: string): Product | undefined {
    return this.allProducts.find(p => p.id === id);
  }

  getBySlug(slug: string): Product | undefined {
    return this.allProducts.find(p => p.slug === slug);
  }

  getByCategory(category: ProductCategory): Product[] {
    return this.allProducts.filter(p => p.category === category);
  }

  getFeatured(): Product[] {
    return this.allProducts.filter(p => p.isFeatured);
  }

  getNew(): Product[] {
    return this.allProducts.filter(p => p.isNew);
  }

  getBestsellers(): Product[] {
    return this.allProducts.filter(p => p.badges?.includes('bestseller'));
  }

  getByIds(ids: string[]): Product[] {
    return this.allProducts.filter(p => ids.includes(p.id));
  }

  search(query: string): Product[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.allProducts;
    return this.allProducts.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q))
    );
  }

  filter(products: Product[], filters: ProductFilter): Product[] {
    let result = [...products];
    if (filters.category) result = result.filter(p => p.category === filters.category);
    if (filters.brand) result = result.filter(p => p.brand === filters.brand);
    if (filters.minPrice !== undefined) result = result.filter(p => p.price >= filters.minPrice!);
    if (filters.maxPrice !== undefined) result = result.filter(p => p.price <= filters.maxPrice!);
    if (filters.skinType && filters.skinType !== 'tous') result = result.filter(p => p.skinType?.includes(filters.skinType as any));
    if (filters.badge) result = result.filter(p => p.badges?.includes(filters.badge as any));
    if (filters.search) result = this.search(filters.search).filter(p => result.includes(p));
    return result;
  }

  sort(products: Product[], sort: SortOption): Product[] {
    const sorted = [...products];
    switch (sort) {
      case 'price-asc': return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc': return sorted.sort((a, b) => b.price - a.price);
      case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
      case 'newest': return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case 'popular': return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
      default: return sorted;
    }
  }

  getCategories(): { id: ProductCategory; name: string; count: number }[] {
    const cats: ProductCategory[] = ['savons', 'huiles', 'pomades', 'parfums', 'soins'];
    return cats.map(c => ({
      id: c,
      name: this.getCategoryLabel(c),
      count: this.allProducts.filter(p => p.category === c).length,
    }));
  }

  getCategoryLabel(cat: ProductCategory): string {
    const labels: Record<ProductCategory, string> = {
      savons: 'Savons',
      huiles: 'Huiles de Soin',
      pomades: 'Pomades & Crèmes',
      parfums: 'Parfums',
      soins: 'Soins & Beauté',
    };
    return labels[cat];
  }

  getBrands(): string[] {
    return [...new Set(this.allProducts.map(p => p.brand))];
  }

  getPriceRange(): { min: number; max: number } {
    const prices = this.allProducts.map(p => p.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }

  getRelated(product: Product, limit = 4): Product[] {
    if (product.relatedProductIds?.length) {
      return this.getByIds(product.relatedProductIds).slice(0, limit);
    }
    return this.allProducts
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, limit);
  }
}
