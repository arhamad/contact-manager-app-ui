import { Observable } from 'rxjs';
import { User } from '@features/auth/models/user.model';

export abstract class AuthApiService {
  abstract login(email: string, password: string): Observable<User>;
  abstract logout(): Observable<void>;
}
