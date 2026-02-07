import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { AuthApiService } from '../auth-api.service';
import { User } from '@features/auth/models/user.model';
import { Role } from '@features/auth/models/role.model';

const MOCK_USERS: (User & { password: string })[] = [
  { id: '1', email: 'admin@example.com', password: 'password', role: Role.ADMIN, firstName: 'Admin', lastName: 'User' },
  { id: '2', email: 'user@example.com', password: 'password', role: Role.USER, firstName: 'Regular', lastName: 'User' },
];

const SIMULATED_DELAY = 300;

@Injectable()
export class MockAuthApiService extends AuthApiService {

  login(email: string, password: string): Observable<User> {
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);

    if (!found) {
      return throwError(() => new Error('Invalid email or password.')).pipe(
        delay(SIMULATED_DELAY)
      );
    }

    const { password: _, ...user } = found;
    return of(user).pipe(delay(SIMULATED_DELAY));
  }

  logout(): Observable<void> {
    return of(undefined).pipe(delay(SIMULATED_DELAY));
  }
}
