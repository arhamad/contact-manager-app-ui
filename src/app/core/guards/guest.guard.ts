import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '@state/auth-state.service';
import { TokenService } from '@core/auth/token.service';

export const guestGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const tokenService = inject(TokenService);
  const router = inject(Router);

  if (authState.currentUser() && !tokenService.isTokenExpired()) {
    return router.createUrlTree(['/contacts']);
  }

  if (tokenService.isTokenExpired()) {
    tokenService.clear();
  }

  return true;
};
