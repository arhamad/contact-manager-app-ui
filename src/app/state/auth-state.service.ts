import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '@features/auth/models/user.model';
import { Role } from '@features/auth/models/role.model';
import { AuthApiService } from '@core/api/auth-api.service';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly api = inject(AuthApiService);

  private currentUserSignal = signal<User | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === Role.ADMIN);
  readonly displayName = computed(() => {
    const user = this.currentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  });

  login(email: string, password: string): Observable<User> {
    return this.api.login(email, password).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  logout(): void {
    this.currentUserSignal.set(null);
    this.api.logout().subscribe();
  }
}
