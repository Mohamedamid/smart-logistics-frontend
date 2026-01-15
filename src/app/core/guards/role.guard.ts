import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export function RoleGuard(auth: AuthService, router: Router, allowedRoles: string[]): boolean {
  const token = auth.getAccessToken();
  if (!token) {
    router.navigate(['/login']);
    return false;
  }
  const payload = JSON.parse(atob(token.split('.')[1]));
  const userRoles: string[] = payload.roles || [];
  if (allowedRoles.some((role) => userRoles.includes(role))) {
    return true;
  }
  router.navigate(['/unauthorized']);
  return false;
}

@Injectable({ providedIn: 'root' })
export class RoleGuardProvider {
  canActivate: CanActivateFn = (route, state) => {
    const allowedRoles = route.data['roles'] as string[];
    return RoleGuard(this.auth, this.router, allowedRoles);
  };
  constructor(private auth: AuthService, private router: Router) {}
}
