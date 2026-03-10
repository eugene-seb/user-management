import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const requiredRole = route.data['role'] as string;
  const user = auth.currentUser();

  if (!user) return router.createUrlTree(['/login']);

  if (user.role === requiredRole || user.role === 'admin') return true;

  console.warn(`[RoleGuard] Access denied — requires "${requiredRole}"`);
  return router.createUrlTree(['/users']);
};
