import {Component, inject, OnInit, signal} from '@angular/core';
import {Contact} from '@features/contacts/models/contact.model';
import {AuthStateService} from '@state/auth-state.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {ContactStateService} from '@state/contact-state.service';
import {switchMap} from 'rxjs/operators';
import {DatePipe} from '@angular/common';
import {ConfirmDialog} from '@shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-contact-detail',
  imports: [
    DatePipe,
    RouterLink,
    ConfirmDialog
  ],
  templateUrl: './contact-detail.html',
  styleUrl: './contact-detail.scss',
})
export class ContactDetail implements OnInit {
  contact = signal<Contact | undefined>(undefined);
  loading = signal(true);
  showDeleteDialog = signal(false);

  readonly isAdmin = inject(AuthStateService).isAdmin;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contactState: ContactStateService
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.contactState.getContactById(params.get('id')!)))
      .subscribe((contact) => {
        this.contact.set(contact);
        this.loading.set(false);
      });
  }

  onDeleteClick(): void {
    this.showDeleteDialog.set(true);
  }

  onDeleteConfirmed(): void {
    const c = this.contact();
    if (!c) return;

    this.showDeleteDialog.set(false);
    this.contactState.deleteContact(c.id).subscribe(() => {
      this.router.navigate(['/contacts']);
    });
  }

  onDeleteCancelled(): void {
    this.showDeleteDialog.set(false);
  }
}
