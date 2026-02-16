import {Component, signal} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthStateService} from '@state/auth-state.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {ValidationMessage} from '@shared/components/validation-message/validation-message';
import {LoginRequest} from '@features/auth/models/login-request.model';
import {environment} from '../../../../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ValidationMessage,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup;
  errorMessage = signal<string | null>(null);
  loading = signal(false);
  showDemoHint = !environment.production;

  constructor(
    private fb: FormBuilder,
    private authState: AuthStateService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.loading.set(true);

    const request: LoginRequest = this.loginForm.value;
    this.authState.login(request).subscribe({
      next: () => {
        this.loading.set(false);
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/contacts';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }
}
