import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '@features/auth/models/user.model';
import { Role } from '@features/auth/models/role.model';
import { AuthApiService } from '@core/api/auth-api.service';
import { TokenService } from '@core/auth/token.service';
import { LoginRequest } from '@features/auth/models/login-request.model';
import { RegisterRequest } from '@features/auth/models/register-request.model';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly api = inject(AuthApiService);
  private readonly tokenService = inject(TokenService);

  private currentUserSignal = signal<User | null>(this.tokenService.getUser());

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === Role.ADMIN);
  readonly displayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  login(request: LoginRequest): Observable<User> {
    return this.api.login(request).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  register(request: RegisterRequest): Observable<User> {
    return this.api.register(request).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  logout(): void {
    this.api.logout().subscribe();
    this.clearSession();
  }

  clearSession(): void {
    this.tokenService.clear();
    this.currentUserSignal.set(null);
  }
}
