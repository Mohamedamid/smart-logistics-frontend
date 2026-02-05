import { Routes } from '@angular/router';
import { UnauthorizedComponent } from './core/unauthorized/unauthorized.component';

// ✅ On garde seulement les routes globales (Auth, Admin, Warehouse)
import { authRoutes } from './features/features.routes';
import { adminRoutes } from './features/features.routes';
import { warehouseRoutes } from './features/features.routes';

// 🛑 SUPPRIME TOUT IMPORT DE CLIENTROUTES ICI !
// import { clientRoutes } ... <- À SUPPRIMER

export const routes: Routes = [
  ...authRoutes, // Login, Register

  // ✅ LE SEUL ET UNIQUE CHEMIN VERS CLIENT (Lazy Loading)
  // C'est ce qui isole le Store et empêche l'erreur NG0200
  {
    path: 'client',
    loadChildren: () => import('./features/client/client.routes').then(m => m.clientRoutes)
  },

  // 🛑 NE METS PAS ...clientRoutes ICI ! (Sinon ça charge au démarrage = Crash)

  ...adminRoutes,
  ...warehouseRoutes,
  
  { path: 'unauthorized', component: UnauthorizedComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/unauthorized' },
];