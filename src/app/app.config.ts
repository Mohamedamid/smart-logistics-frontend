// import {
//   ApplicationConfig,
//   provideBrowserGlobalErrorListeners,
//   provideZoneChangeDetection,
// } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { 
//   HTTP_INTERCEPTORS, 
//   provideHttpClient, 
//   withInterceptorsFromDi 
// } from '@angular/common/http';

// import { routes } from './app.routes';

// import { JwtInterceptor } from './core/auth/jwt.interceptor';
// import { RefreshTokenInterceptor } from './core/auth/refresh-token.interceptor';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideBrowserGlobalErrorListeners(),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//     provideRouter(routes),

//     provideHttpClient(withInterceptorsFromDi()),

//     { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },

//     { provide: HTTP_INTERCEPTORS, useClass: RefreshTokenInterceptor, multi: true },
//   ],
// };

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';

// 👇 1. IMPORTI HADO
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { JwtInterceptor } from './core/auth/jwt.interceptor';
import { RefreshTokenInterceptor } from './core/auth/refresh-token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),

    // 👇 2. HADO HUMA LI NAQSIN (Droriyin jiddan)
    provideStore(), 
    provideEffects(),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),

    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: RefreshTokenInterceptor, multi: true },
  ],
};