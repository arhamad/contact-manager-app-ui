import { Provider } from '@angular/core';
import { AuthApiService } from './auth-api.service';
import { ContactApiService } from './contact-api.service';
import { MockAuthApiService } from './mock/mock-auth-api.service';
import { MockContactApiService } from './mock/mock-contact-api.service';

export const apiProviders: Provider[] = [
  { provide: AuthApiService, useClass: MockAuthApiService },
  { provide: ContactApiService, useClass: MockContactApiService },
];
