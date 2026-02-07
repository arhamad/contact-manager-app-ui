import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '@state/auth-state.service';

/**
 * Auth guard — checks if the user is logged in.
 * Redirects to /login with a returnUrl query param if not authenticated.
 *
 * TODO (Week 12): Implement JWT-based authentication:
 * - Check for valid token in localStorage (not expired)
 * - Configure CORS on the Spring Boot backend to allow requests from Angular dev server
 * - Add HTTP interceptor to attach Authorization header to outgoing requests
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const router = inject(Router);

  if (authState.currentUser()) {
    return true;
  }

  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};
