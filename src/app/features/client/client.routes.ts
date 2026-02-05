import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { AuthGuardProvider } from '../../core/guards/auth.guard';
import { RoleGuardProvider } from '../../core/guards/role.guard';
import { ClientLayoutComponent } from './layout/client-layout/client-layout'; // Ensure correct path
import { ClientDashboard } from './client-dashboard/client-dashboard'; // Ensure correct path
import { CartComponent } from './pages/cart/cart.component';
import { productReducer } from './store/product.reducer';
import { ProductEffects } from './store/product.effects';

export const clientRoutes: Routes = [
  {
    path: '',
    component: ClientLayoutComponent,
    canActivate: [AuthGuardProvider, RoleGuardProvider],
    data: { roles: ['ROLE_CLIENT'] },
    // ✅ PROVIDERS HERE (Standard way)

    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: ClientDashboard },
      { path: 'cart', component: CartComponent },

      // ✅ LAZY COMPONENT (Crucial)
      {
        path: 'catalog',
        loadComponent: () =>
          import('./pages/catalogue/catalogue.component').then((m) => m.CatalogueComponent),
        providers: [
          provideState({ name: 'products', reducer: productReducer }),
          provideEffects([ProductEffects]),
        ],
      },
    ],
  },
];
