import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Kyiv LuxeBouquets® - Flower Delivery'
  },
  {
    path: 'shop',
    loadComponent: () => import('./pages/shop/shop.component').then(m => m.ShopComponent),
    title: 'Shop - Kyiv LuxeBouquets®'
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
    title: 'Product - Kyiv LuxeBouquets®'
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'About Us - Kyiv LuxeBouquets®'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Contact - Kyiv LuxeBouquets®'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
