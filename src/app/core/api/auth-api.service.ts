import { Observable } from 'rxjs';
import { User } from '@features/auth/models/user.model';
import { LoginRequest } from '@features/auth/models/login-request.model';
import { RegisterRequest } from '@features/auth/models/register-request.model';

export abstract class AuthApiService {
  abstract login(request: LoginRequest): Observable<User>;
  abstract register(request: RegisterRequest): Observable<User>;
  abstract logout(): Observable<void>;
}
