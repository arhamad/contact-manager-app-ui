import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '@state/auth-state.service';
import { TokenService } from '@core/auth/token.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const tokenService = inject(TokenService);
  const router = inject(Router);

  if (authState.currentUser() && !tokenService.isTokenExpired()) {
    return true;
  }

  if (tokenService.isTokenExpired()) {
    tokenService.clear();
  }

  return router.createUrlTree(['/auth/login'], {
    queryParams: { returnUrl: state.url },
  });
};
