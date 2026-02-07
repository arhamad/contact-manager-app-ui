import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '@state/auth-state.service';
import { Role } from '@features/auth/models/role.model';

/**
 * Role guard factory — restricts routes to users with the specified role.
 * Redirects to /contacts if the user's role doesn't match.
 */
export function roleGuard(requiredRole: Role): CanActivateFn {
  return () => {
    const authState = inject(AuthStateService);
    const router = inject(Router);

    if (authState.currentUser()?.role === requiredRole) {
      return true;
    }

    return router.createUrlTree(['/contacts']);
  };
}
