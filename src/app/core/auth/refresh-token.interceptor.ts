import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse,
  HttpResponse,
} from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable()
export class RefreshTokenInterceptor implements HttpInterceptor {
  private isRefreshing = false;

  constructor(private auth: AuthService, private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && !req.url.endsWith('/auth/refresh')) {
          const refreshToken = this.auth.getRefreshToken();
          if (refreshToken && !this.isRefreshing) {
            this.isRefreshing = true;
            return this.auth.refreshToken({ refreshToken }).pipe(
              switchMap((res) => {
                this.isRefreshing = false;
                // إعادة إرسال الطلب الأصلي مع التوكن الجديد
                const cloned = req.clone({
                  setHeaders: { Authorization: `Bearer ${res.accessToken}` },
                });
                return next.handle(cloned);
              }),
              catchError((refreshError) => {
                this.isRefreshing = false;
                this.auth.logout({ refreshToken }).subscribe();
                this.router.navigate(['/login']);
                return throwError(() => refreshError);
              })
            );
          } else {
            this.auth.logout({ refreshToken: refreshToken || '' }).subscribe();
            this.router.navigate(['/login']);
          }
        }
        return throwError(() => error);
      })
    );
  }
}
