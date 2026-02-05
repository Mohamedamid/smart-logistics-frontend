import { Routes } from '@angular/router';
import { AuthGuardProvider } from '../core/guards/auth.guard';
import { RoleGuardProvider } from '../core/guards/role.guard';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';

import { AdminLayoutComponent } from './admin/layout/admin-layout/admin-layout';
// import { ClientLayoutComponent } from './client/layout/client-layout/client-layout';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard';
import { ProductListComponent } from './admin/pages/product-list/product-list.component';
import { ProductFormComponent } from './admin/pages/product-form/product-form.component';
import { WarehouseListComponent } from './admin/pages/warehouse-list/warehouse-list.component';
import { InventoryListComponent } from './admin/pages/inventory-list/inventory-list.component';
import { InventoryFormComponent } from './admin/pages/inventory-form/inventory-form.component';
import { UserListComponent } from './admin/pages/user-list/user-list.component';
import { UserFormComponent } from './admin/pages/user-form/user-form.component';
import { ClientListComponent } from './admin/pages/client-list/client-list.component';
import { ClientFormComponent } from './admin/pages/client-form/client-form.component';
import { OrderListComponent } from './admin/pages/order-list/order-list.component';
import { OrderFormComponent } from './admin/pages/order-form/order-form.component';
// import { ClientDashboard } from './client/client-dashboard/client-dashboard';
// import { CartComponent } from './client/pages/cart/cart.component';
// import { CatalogueComponent } from './client/pages/catalogue/catalogue.component';

export const adminRoutes: Routes = [
  {
    path: 'admin',
    canActivate: [AuthGuardProvider, RoleGuardProvider],
    data: { roles: ['ROLE_ADMIN'] },
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'users', component: UserListComponent },
      { path: 'users/add', component: UserFormComponent },
      { path: 'users/edit/:id', component: UserFormComponent },
      { path: 'clients', component: ClientListComponent },
      { path: 'clients/add', component: ClientFormComponent },
      { path: 'clients/edit/:id', component: ClientFormComponent },
      { path: 'products', component: ProductListComponent },
      { path: 'products/add', component: ProductFormComponent },
      { path: 'products/edit/:id', component: ProductFormComponent },
      { path: 'inventory', component: InventoryListComponent },
      { path: 'inventory/add', component: InventoryFormComponent },
      { path: 'inventory/edit/:id', component: InventoryFormComponent },
      { path: 'warehouses', component: WarehouseListComponent },
      { path: 'orders', component: OrderListComponent },
      { path: 'orders/add', component: OrderFormComponent },
      { path: 'orders/edit/:id', component: OrderFormComponent },
    ],
  },
];

// export const clientRoutes: Routes = [
//   {
//     path: 'client',
//     canActivate: [AuthGuardProvider, RoleGuardProvider],
//     data: { roles: ['ROLE_CLIENT'] },
//     component: ClientLayoutComponent,
//     children: [
//       { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
//       {path: 'dashboard', component: ClientDashboard},
//       {path: 'cart', component: CartComponent},
//       { path: 'catalog', component: CatalogueComponent },
//     ],
//   },
// ];

// export const clientRoutes: Routes = [
//   {
//     path: 'client',
//     loadChildren: () => import('./client/client.routes').then(m => m.clientRoutes)
//   },
// ];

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
