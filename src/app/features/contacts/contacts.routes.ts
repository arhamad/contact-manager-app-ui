import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '@core/guards/unsaved-changes.guard';
import { roleGuard } from '@core/guards/role.guard';
import {Role} from '@features/auth/models/role.model';

export const contactsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/contact-list/contact-list').then((m) => m.ContactList),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/contact-add/contact-add').then((m) => m.ContactAdd),
    canActivate: [roleGuard(Role.ADMIN)],
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/contact-detail/contact-detail').then((m) => m.ContactDetail),
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./pages/contact-edit/contact-edit').then((m) => m.ContactEdit),
    canActivate: [roleGuard(Role.ADMIN)],
    canDeactivate: [unsavedChangesGuard],
  },
];
