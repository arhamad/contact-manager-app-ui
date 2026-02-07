import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ContactApiService } from '../contact-api.service';
import { Contact } from '@features/contacts/models/contact.model';

const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice.johnson@example.com',
    phone: '(555) 123-4567',
    notes: 'Met at the Angular conference. Works on frontend architecture.',
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
  },
  {
    id: '2',
    firstName: 'Bob',
    lastName: 'Smith',
    email: 'bob.smith@example.com',
    phone: '(555) 987-6543',
    notes: 'Project manager for the new dashboard project.',
    createdAt: new Date('2025-02-20'),
    updatedAt: new Date('2025-03-10'),
  },
  {
    id: '3',
    firstName: 'Carol',
    lastName: 'Williams',
    email: 'carol.williams@example.com',
    phone: '(555) 456-7890',
    createdAt: new Date('2025-03-05'),
    updatedAt: new Date('2025-03-05'),
  },
];

const SIMULATED_DELAY = 300;

@Injectable()
export class MockContactApiService extends ContactApiService {
  private contacts: Contact[] = [...MOCK_CONTACTS];
  private nextId = 4;

  getAll(): Observable<Contact[]> {
    return of([...this.contacts]).pipe(delay(SIMULATED_DELAY));
  }

  getById(id: string): Observable<Contact> {
    const contact = this.contacts.find((c) => c.id === id);
    if (!contact) {
      return throwError(() => new Error(`Contact with id ${id} not found`));
    }
    return of({ ...contact }).pipe(delay(SIMULATED_DELAY));
  }

  create(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact> {
    const now = new Date();
    const newContact: Contact = {
      ...data,
      id: String(this.nextId++),
      createdAt: now,
      updatedAt: now,
    };
    this.contacts = [...this.contacts, newContact];
    return of(newContact).pipe(delay(SIMULATED_DELAY));
  }

  update(id: string, data: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>): Observable<Contact> {
    const index = this.contacts.findIndex((c) => c.id === id);
    if (index === -1) {
      return throwError(() => new Error(`Contact with id ${id} not found`));
    }

    const updated: Contact = {
      ...this.contacts[index],
      ...data,
      updatedAt: new Date(),
    };
    this.contacts = [...this.contacts];
    this.contacts[index] = updated;
    return of(updated).pipe(delay(SIMULATED_DELAY));
  }

  delete(id: string): Observable<void> {
    this.contacts = this.contacts.filter((c) => c.id !== id);
    return of(undefined as void).pipe(delay(SIMULATED_DELAY));
  }
}
