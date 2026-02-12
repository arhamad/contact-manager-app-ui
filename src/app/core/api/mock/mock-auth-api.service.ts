import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { AuthApiService } from '../auth-api.service';
import { User } from '@features/auth/models/user.model';
import { Role } from '@features/auth/models/role.model';
import { LoginRequest } from '@features/auth/models/login-request.model';
import { RegisterRequest } from '@features/auth/models/register-request.model';

const MOCK_USERS: (User & { password: string })[] = [
  { id: '1', email: 'admin@example.com', password: 'password', role: Role.ADMIN, firstName: 'Admin', lastName: 'User' },
  { id: '2', email: 'user@example.com', password: 'password', role: Role.USER, firstName: 'Regular', lastName: 'User' },
];

const SIMULATED_DELAY = 300;

@Injectable()
export class MockAuthApiService extends AuthApiService {

  login(request: LoginRequest): Observable<User> {
    const found = MOCK_USERS.find((u) => u.email === request.email && u.password === request.password);

    if (!found) {
      return throwError(() => new Error('Invalid email or password.')).pipe(
        delay(SIMULATED_DELAY)
      );
    }

    const { password: _, ...user } = found;
    return of(user).pipe(delay(SIMULATED_DELAY));
  }

  register(request: RegisterRequest): Observable<User> {
    const exists = MOCK_USERS.some((u) => u.email === request.email);

    if (exists) {
      return throwError(() => new Error('An account with this email already exists.')).pipe(
        delay(SIMULATED_DELAY)
      );
    }

    const newUser = {
      id: String(MOCK_USERS.length + 1),
      email: request.email,
      password: request.password,
      firstName: request.firstName,
      lastName: request.lastName,
      role: Role.USER,
    };

    MOCK_USERS.push(newUser);

    const { password: _, ...user } = newUser;
    return of(user).pipe(delay(SIMULATED_DELAY));
  }

  logout(): Observable<void> {
    return of(undefined).pipe(delay(SIMULATED_DELAY));
  }
}
