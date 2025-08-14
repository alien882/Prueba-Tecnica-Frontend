import { Routes } from '@angular/router';
import {authGuard} from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./auth/register/register.component').then(m => m.RegisterComponent) },
  { path: 'categories', loadComponent: () => import('./categories/category-list/category-list.component').then(m => m.CategoryListComponent), canActivate: [authGuard] },
  { path: 'categories/create', loadComponent: () => import('./categories/category-form/category-form.component').then(m => m.CategoryFormComponent), canActivate: [authGuard] },
  { path: 'categories/edit/:id', loadComponent: () => import('./categories/category-form/category-form.component').then(m => m.CategoryFormComponent), canActivate: [authGuard] },
  { path: 'products', loadComponent: () => import('./products/product-list/product-list.component').then(m => m.ProductListComponent), canActivate: [authGuard] },
  { path: 'products/create', loadComponent: () => import('./products/product-form/product-form.component').then(m => m.ProductFormComponent), canActivate: [authGuard] },
  { path: 'products/edit/:id', loadComponent: () => import('./products/product-form/product-form.component').then(m => m.ProductFormComponent), canActivate: [authGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
