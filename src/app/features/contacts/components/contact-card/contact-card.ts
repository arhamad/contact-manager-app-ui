import {Component, inject, input, output} from '@angular/core';
import {Contact} from '@features/contacts/models/contact.model';
import {AuthStateService} from '@state/auth-state.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-contact-card',
  imports: [
    RouterLink
  ],
  templateUrl: './contact-card.html',
  styleUrl: './contact-card.scss',
})
export class ContactCard {
  readonly contact = input.required<Contact>();
  readonly deleteRequested = output<Contact>();

  readonly isAdmin = inject(AuthStateService).isAdmin;

  onDelete(): void {
    this.deleteRequested.emit(this.contact());
  }
}
