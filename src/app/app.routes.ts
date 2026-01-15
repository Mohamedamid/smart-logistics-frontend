import { Routes } from '@angular/router';
import { UnauthorizedComponent } from './core/unauthorized/unauthorized.component';
import { authRoutes } from './features/features.routes';
import { clientRoutes } from './features/features.routes';
import { adminRoutes } from './features/features.routes';
import { warehouseRoutes } from './features/features.routes';

export const routes: Routes = [
  ...authRoutes,
  ...clientRoutes,
  ...adminRoutes,
  ...warehouseRoutes,
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/unauthorized' },
];
