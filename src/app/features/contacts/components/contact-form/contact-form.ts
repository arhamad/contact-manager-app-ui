import {Component, input, OnInit, output} from '@angular/core';
import {Contact} from '@features/contacts/models/contact.model';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ValidationMessage} from '@shared/components/validation-message/validation-message';

@Component({
  selector: 'app-contact-form',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ValidationMessage
  ],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm implements OnInit {
  readonly initialData = input<Contact | null>(null);
  readonly loading = input(false);
  readonly formSubmitted = output<Omit<Contact, 'id' | 'createdAt' | 'updatedAt'>>();

  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  get isDirty(): boolean {
    return this.contactForm?.dirty ?? false;
  }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.maxLength(20)]],
      notes: ['', [Validators.maxLength(500)]],
    });

    const data = this.initialData();
    if (data) {
      this.contactForm.patchValue({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        notes: data.notes ?? '',
      });
      this.contactForm.markAsPristine();
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.formSubmitted.emit(this.contactForm.getRawValue());
  }

  markAsPristine(): void {
    this.contactForm.markAsPristine();
  }
}
