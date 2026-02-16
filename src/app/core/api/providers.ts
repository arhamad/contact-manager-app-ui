import { Provider } from '@angular/core';
import { AuthApiService } from './auth-api.service';
import { ContactApiService } from './contact-api.service';
import { HttpAuthApiService } from './http/http-auth-api.service';
import { HttpContactApiService } from './http/http-contact-api.service';

export const apiProviders: Provider[] = [
  { provide: AuthApiService, useClass: HttpAuthApiService },
  { provide: ContactApiService, useClass: HttpContactApiService },
];
