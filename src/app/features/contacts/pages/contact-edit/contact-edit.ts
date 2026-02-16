import {Component, OnInit, signal, ViewChild} from '@angular/core';
import {HasUnsavedChanges} from '@core/guards/unsaved-changes.guard';
import {Contact} from '@features/contacts/models/contact.model';
import {ActivatedRoute, Router} from '@angular/router';
import {ContactStateService} from '@state/contact-state.service';
import {switchMap} from 'rxjs/operators';
import {ContactForm} from '@features/contacts/components/contact-form/contact-form';

@Component({
  selector: 'app-contact-edit',
  imports: [
    ContactForm
  ],
  templateUrl: './contact-edit.html',
  styleUrl: './contact-edit.scss',
})
export class ContactEdit implements OnInit, HasUnsavedChanges {
  @ViewChild(ContactForm) formComponent!: ContactForm;

  contact = signal<Contact | undefined>(undefined);
  notification = signal<{ message: string; type: 'error' } | null>(null);
  saving = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contactState: ContactStateService
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.contactState.getContactById(params.get('id')!)))
      .subscribe((contact) => {
        if (contact) {
          this.contact.set(contact);
        } else {
          this.router.navigate(['/contacts']);
        }
      });
  }

  hasUnsavedChanges(): boolean {
    return this.formComponent?.isDirty ?? false;
  }

  onFormSubmitted(data: Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>): void {
    const c = this.contact();
    if (!c) return;

    this.saving.set(true);
    this.contactState.updateContact(c.id, data).subscribe({
      next: () => {
        this.formComponent.markAsPristine();
        this.router.navigate(['/contacts', c.id]);
      },
      error: (err) => {
        this.saving.set(false);
        this.notification.set({ message: err.message, type: 'error' });
      },
    });
  }
}
