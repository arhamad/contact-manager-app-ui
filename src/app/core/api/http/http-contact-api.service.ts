import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ContactApiService } from '../contact-api.service';
import { Contact } from '@features/contacts/models/contact.model';
import { environment } from '../../../../environments/environment';

function deserializeContact(data: Record<string, unknown>): Contact {
  return {
    ...data,
    createdAt: new Date(data['createdAt'] as string),
    updatedAt: new Date(data['updatedAt'] as string),
  } as Contact;
}

@Injectable()
export class HttpContactApiService extends ContactApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/contacts`;

  getAll(): Observable<Contact[]> {
    return this.http.get<Record<string, unknown>[]>(this.baseUrl).pipe(
      map((contacts) => contacts.map(deserializeContact))
    );
  }

  getById(id: string): Observable<Contact> {
    return this.http.get<Record<string, unknown>>(`${this.baseUrl}/${id}`).pipe(
      map(deserializeContact)
    );
  }

  create(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact> {
    return this.http.post<Record<string, unknown>>(this.baseUrl, data).pipe(
      map(deserializeContact)
    );
  }

  update(id: string, data: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>): Observable<Contact> {
    return this.http.put<Record<string, unknown>>(`${this.baseUrl}/${id}`, data).pipe(
      map(deserializeContact)
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
