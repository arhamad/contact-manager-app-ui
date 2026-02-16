import {Component, signal, ViewChild} from '@angular/core';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';
import {ContactStateService} from '@state/contact-state.service';
import {Router} from '@angular/router';
import {Contact} from '@features/contacts/models/contact.model';
import {ContactForm} from '@features/contacts/components/contact-form/contact-form';

@Component({
  selector: 'app-contact-add',
  imports: [
    ContactForm
  ],
  templateUrl: './contact-add.html',
  styleUrl: './contact-add.scss',
})
export class ContactAdd implements HasUnsavedChanges {
  @ViewChild(ContactForm) formComponent!: ContactForm;

  notification = signal<{ message: string; type: 'error' } | null>(null);
  saving = signal(false);

  constructor(
    private contactState: ContactStateService,
    private router: Router
  ) {}

  hasUnsavedChanges(): boolean {
    return this.formComponent?.isDirty ?? false;
  }

  onFormSubmitted(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.saving.set(true);
    this.contactState.addContact(data).subscribe({
      next: (contact) => {
        this.formComponent.markAsPristine();
        this.router.navigate(['/contacts', contact.id]);
      },
      error: (err) => {
        this.saving.set(false);
        this.notification.set({ message: err.message, type: 'error' });
      },
    });
  }
}
