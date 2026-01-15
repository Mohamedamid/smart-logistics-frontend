import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export function AuthGuard(auth: AuthService, router: Router): boolean {
  if (auth.getAccessToken()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
}

@Injectable({ providedIn: 'root' })
export class AuthGuardProvider {
  canActivate: CanActivateFn = (route, state) => AuthGuard(this.auth, this.router);
  constructor(private auth: AuthService, private router: Router) {}
}
