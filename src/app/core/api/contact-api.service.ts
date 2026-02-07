import { Observable } from 'rxjs';
import { Contact } from '@features/contacts/models/contact.model';

export abstract class ContactApiService {
  abstract getAll(): Observable<Contact[]>;
  abstract getById(id: string): Observable<Contact>;
  abstract create(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact>;
  abstract update(id: string, data: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>): Observable<Contact>;
  abstract delete(id: string): Observable<void>;
}
