import {Component, inject, OnInit, signal} from '@angular/core';
import {Contact} from '@features/contacts/models/contact.model';
import {AuthStateService} from '@state/auth-state.service';
import {ContactStateService} from '@state/contact-state.service';
import {ConfirmDialog} from '@shared/components/confirm-dialog/confirm-dialog';
import {ContactCard} from '@features/contacts/components/contact-card/contact-card';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-contact-list',
  imports: [
    ConfirmDialog,
    ContactCard,
    RouterLink
  ],
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.scss',
})
export class ContactList implements OnInit {
  readonly contacts = inject(ContactStateService).contacts;
  readonly loading = inject(ContactStateService).loading;
  readonly error = inject(ContactStateService).error;

  showDeleteDialog = signal(false);
  contactToDelete = signal<Contact | null>(null);
  notification = signal<{ message: string; type: 'success' | 'error' } | null>(null);

  readonly isAdmin = inject(AuthStateService).isAdmin;

  constructor(private contactState: ContactStateService) {}

  ngOnInit(): void {
    this.contactState.loadContacts();
  }

  onDeleteRequested(contact: Contact): void {
    this.contactToDelete.set(contact);
    this.showDeleteDialog.set(true);
  }

  onDeleteConfirmed(): void {
    const contact = this.contactToDelete();
    if (!contact) return;

    this.showDeleteDialog.set(false);
    this.contactState.deleteContact(contact.id).subscribe({
      next: () => {
        this.showNotification(`${contact.firstName} ${contact.lastName} has been deleted.`, 'success');
      },
      error: () => {
        this.showNotification('Failed to delete contact. Please try again.', 'error');
      },
    });
    this.contactToDelete.set(null);
  }

  onDeleteCancelled(): void {
    this.showDeleteDialog.set(false);
    this.contactToDelete.set(null);
  }

  private showNotification(message: string, type: 'success' | 'error'): void {
    this.notification.set({ message, type });
    setTimeout(() => this.notification.set(null), 3000);
  }
}
