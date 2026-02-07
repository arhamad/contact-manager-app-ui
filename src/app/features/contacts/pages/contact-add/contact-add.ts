import {Component, ViewChild} from '@angular/core';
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

  constructor(
    private contactState: ContactStateService,
    private router: Router
  ) {}

  hasUnsavedChanges(): boolean {
    return this.formComponent?.isDirty ?? false;
  }

  onFormSubmitted(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.contactState.addContact(data).subscribe((contact) => {
      this.formComponent.markAsPristine();
      this.router.navigate(['/contacts', contact.id]);
    });
  }
}
