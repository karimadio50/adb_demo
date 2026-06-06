import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ProductDetailComponent } from './features/product-detail/product-detail.component';
import { CartComponent } from './features/cart/cart.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { OrderConfirmationComponent } from './features/order-confirmation/order-confirmation.component';
import { AdminComponent } from './features/admin/admin.component';
import { AboutComponent } from './features/about/about.component';
import { AccountComponent } from './features/account/account.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { BlogComponent } from './features/blog/blog.component';
import { ContactComponent } from './features/contact/contact.component';
import { FaqComponent } from './features/faq/faq.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'boutique',
    loadComponent: () => import('./features/shop/shop.component').then(m => m.ShopComponent),
  },
  {
    path: 'produit/:slug',
    component: ProductDetailComponent,
  },
  {
    path: 'panier',
    component: CartComponent,
  },
  {
    path: 'commande',
    component: CheckoutComponent,
  },
  {
    path: 'confirmation/:orderNumber',
    component: OrderConfirmationComponent,
  },
  {
    path: 'connexion',
    component: LoginComponent,
  },
  {
    path: 'inscription',
    component: RegisterComponent,
  },
  {
    path: 'compte',
    component: AccountComponent,
  },
  {
    path: 'compte/commandes',
    component: AccountComponent,
  },
  {
    path: 'compte/favoris',
    component: AccountComponent,
  },
  {
    path: 'blog',
    component: BlogComponent,
  },
  {
    path: 'contact',
    component: ContactComponent,
  },
  {
    path: 'admin',
    component: AdminComponent,
  },
  {
    path: 'faq',
    component: FaqComponent,
  },
  {
    path: 'a-propos',
    component: AboutComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
