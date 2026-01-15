import { Routes } from '@angular/router';
import { AuthGuardProvider } from '../core/guards/auth.guard';
import { RoleGuardProvider } from '../core/guards/role.guard';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';

// ✅ المسارات الصحيحة
import { AdminLayoutComponent } from './admin/layout/admin-layout/admin-layout';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard';
import { ProductListComponent } from './admin/pages/product-list/product-list.component';
import { ProductFormComponent } from './admin/pages/product-form/product-form.component';
import { InventoryListComponent } from './admin/pages/inventory-list/inventory-list.component';
import { WarehouseListComponent } from './admin/pages/warehouse-list/warehouse-list.component';

export const adminRoutes: Routes = [
  {
    path: 'admin',
    canActivate: [AuthGuardProvider, RoleGuardProvider],
    data: { roles: ['ROLE_ADMIN'] },
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'products', component: ProductListComponent },
      { path: 'products/add', component: ProductFormComponent },
      { path: 'products/edit/:id', component: ProductFormComponent },
      { path: 'inventory', component: InventoryListComponent },
      { path: 'warehouses', component: WarehouseListComponent },
    ],
  },
];

export const clientRoutes: Routes = [
  {
    path: 'client',
    canActivate: [AuthGuardProvider, RoleGuardProvider],
    data: { roles: ['ROLE_CLIENT'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./client/dashboard.component').then((m) => m.DashboardComponent),
      },
    ],
  },
];

export const warehouseRoutes: Routes = [
  {
    path: 'warehouse',
    canActivate: [AuthGuardProvider, RoleGuardProvider],
    data: { roles: ['ROLE_WAREHOUSE_MANAGER'] },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./warehouse/dashboard.component').then((m) => m.DashboardComponent),
      },
    ],
  },
];

export const authRoutes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
];
