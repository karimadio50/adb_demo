import { Component, OnInit, OnDestroy, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { TESTIMONIALS, BLOG_POSTS, Testimonial, BlogPost } from '../../data/mock-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  private productService = inject(ProductService);

  currentSlide = signal(0);
  activeTab = signal<'featured' | 'new' | 'promo'>('featured');
  displayedProducts = signal<Product[]>([]);

  heroSlides = [
    {
      id: 1,
      bg: 'assets/images/banners/banner-gommage.jpg',
      tag: 'Nouvelle Collection',
      title: 'Révélez votre beauté naturelle',
      subtitle: 'Découvrez nos savons gommants et huiles de soin formulés avec les meilleurs ingrédients africains.',
      cta: 'Découvrir la boutique',
      link: '/boutique',
    },
    {
      id: 2,
      bg: 'assets/images/banners/banner-hydratation.jpg',
      tag: 'Gamme MOYAH',
      title: "Les parfums de l'Afrique",
      subtitle: "Des fragrances envoûtantes qui racontent l'histoire de notre continent.",
      cta: 'Explorer les parfums',
      link: '/boutique',
    },
    {
      id: 3,
      bg: 'assets/images/banners/banner-2-en-1.jpg',
      tag: 'Soins & Beauté',
      title: 'Votre routine beauté sublimée',
      subtitle: 'Des sérums, masques et crèmes pour une peau rayonnante, formulés pour les peaux africaines.',
      cta: 'Voir les soins',
      link: '/boutique',
    },
  ];

  categories = [
    { id: 'savons', name: 'Savons', icon: '🧼', count: 8, image: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=400&q=80' },
    { id: 'huiles', name: 'Huiles', icon: '🌿', count: 6, image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80' },
    { id: 'pomades', name: 'Pomades', icon: '🫙', count: 5, image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=400&q=80' },
    { id: 'parfums', name: 'Parfums', icon: '🌸', count: 5, image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80' },
    { id: 'soins', name: 'Soins', icon: '✨', count: 5, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80' },
  ];

  stats = [
    { number: '2 500+', label: 'Clients satisfaits' },
    { number: '50+', label: 'Produits de qualité' },
    { number: '5 ans', label: "D'expertise beauté" },
    { number: '4.8/5', label: 'Note moyenne clients' },
  ];

  moyahImages = [
    'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600&q=80',
    'https://images.unsplash.com/photo-1617897903246-719242758050?w=300&q=80',
    'https://images.unsplash.com/photo-1628348070889-cb656235b4eb?w=300&q=80',
  ];

  testimonials: Testimonial[] = TESTIMONIALS;
  blogPosts: BlogPost[] = BLOG_POSTS.slice(0, 3);

  allFeaturedProducts: Product[] = [];
  private featuredProducts: Product[] = [];
  private newProducts: Product[] = [];
  private promoProducts: Product[] = [];
  private slideInterval: any;

  ngOnInit(): void {
    this.featuredProducts = this.productService.getFeatured();
    this.newProducts = this.productService.getNew();
    this.promoProducts = this.productService.getAll().filter(p => p.badges?.includes('promo'));
    this.allFeaturedProducts = this.productService.getAll();
    this.displayedProducts.set(this.featuredProducts);

    const cats = this.productService.getCategories();
    this.categories = this.categories.map(c => ({
      ...c,
      count: cats.find(x => x.id === c.id)?.count ?? c.count,
    }));

    this.startSlideshow();
  }

  ngOnDestroy(): void {
    if (this.slideInterval) clearInterval(this.slideInterval);
  }

  startSlideshow(): void {
    this.slideInterval = setInterval(() => this.nextSlide(), 5000);
  }

  nextSlide(): void {
    this.currentSlide.update(s => (s + 1) % this.heroSlides.length);
  }

  prevSlide(): void {
    this.currentSlide.update(s => (s - 1 + this.heroSlides.length) % this.heroSlides.length);
  }

  goToSlide(i: number): void {
    this.currentSlide.set(i);
  }

  setTab(tab: 'featured' | 'new' | 'promo'): void {
    this.activeTab.set(tab);
    const map = {
      featured: this.featuredProducts,
      new: this.newProducts,
      promo: this.promoProducts,
    };
    this.displayedProducts.set(map[tab]);
  }
}
