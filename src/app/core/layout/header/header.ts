import {Component, inject} from '@angular/core';
import {AuthStateService} from '@state/auth-state.service';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private authState = inject(AuthStateService);
  private router = inject(Router);

  readonly currentUser = this.authState.currentUser;
  readonly isLoggedIn = this.authState.isLoggedIn;
  readonly isAdmin = this.authState.isAdmin;
  readonly displayName = this.authState.displayName;

  logout(): void {
    this.authState.logout();
    this.router.navigate(['/auth/login']);
  }
}
