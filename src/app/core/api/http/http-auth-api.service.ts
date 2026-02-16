import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthApiService } from '../auth-api.service';
import { User } from '@features/auth/models/user.model';
import { AuthResponse } from '@features/auth/models/auth-response.model';
import { LoginRequest } from '@features/auth/models/login-request.model';
import { RegisterRequest } from '@features/auth/models/register-request.model';
import { TokenService } from '@core/auth/token.service';
import { environment } from '../../../../environments/environment';

@Injectable()
export class HttpAuthApiService extends AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly baseUrl = `${environment.apiBaseUrl}/auth`;

  login(request: LoginRequest): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request).pipe(
      map((response) => {
        this.tokenService.save(response.token, response.user);
        return response.user;
      })
    );
  }

  register(request: RegisterRequest): Observable<User> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, request).pipe(
      map((response) => {
        this.tokenService.save(response.token, response.user);
        return response.user;
      })
    );
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/logout`, null);
  }
}
