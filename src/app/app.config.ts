import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { JwtInterceptor } from './core/auth/jwt.interceptor';
// ❌ قم بتعليق هذا السطر مؤقتاً
// import { RefreshTokenInterceptor } from './core/refresh-token.interceptor';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    
    // ✅ JwtInterceptor موجود، نتركه كما هو
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },

    // ❌ قم بتعليق هذا السطر مؤقتاً لتفادي الخطأ
    // { provide: HTTP_INTERCEPTORS, useClass: RefreshTokenInterceptor, multi: true },
  ],
};