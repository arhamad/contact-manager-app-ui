import { inject, Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import { Contact } from '@features/contacts/models/contact.model';
import { ContactApiService } from '@core/api/contact-api.service';

@Injectable({ providedIn: 'root' })
export class ContactStateService {
  private readonly api = inject(ContactApiService);

  private contactsSignal = signal<Contact[]>([]);
  private loadingSignal = signal(false);
  private errorSignal = signal<string | null>(null);

  readonly contacts = this.contactsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  loadContacts(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.api.getAll().pipe(
      finalize(() => this.loadingSignal.set(false))
    ).subscribe({
      next: (contacts) => this.contactsSignal.set(contacts),
      error: (err) => this.errorSignal.set(err.message),
    });
  }

  getContactById(id: string): Observable<Contact | undefined> {
    return this.api.getById(id).pipe(
      catchError(() => of(undefined))
    );
  }

  addContact(contactData: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): Observable<Contact> {
    return this.api.create(contactData).pipe(
      tap((contact) => {
        this.contactsSignal.update(current => [...current, contact]);
      })
    );
  }

  updateContact(
    id: string,
    contactData: Partial<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>
  ): Observable<Contact> {
    return this.api.update(id, contactData).pipe(
      tap((updated) => {
        this.contactsSignal.update(current => current.map((c) => (c.id === id ? updated : c)));
      })
    );
  }

  deleteContact(id: string): Observable<void> {
    return this.api.delete(id).pipe(
      tap(() => {
        this.contactsSignal.update(current => current.filter((c) => c.id !== id));
      })
    );
  }
}
