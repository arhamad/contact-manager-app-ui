import {Component, signal} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators} from '@angular/forms';
import {AuthStateService} from '@state/auth-state.service';
import {Router, RouterLink} from '@angular/router';
import {ValidationMessage} from '@shared/components/validation-message/validation-message';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ValidationMessage,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  registerForm: FormGroup;
  errorMessage = signal<string | null>(null);
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private authState: AuthStateService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    }, { validators: this.passwordMatchValidator });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.loading.set(true);

    const { confirmPassword, ...request } = this.registerForm.value;
    this.authState.register(request).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigateByUrl('/contacts');
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }

  private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPasswordCtrl = group.get('confirmPassword')!;
    const isMatch = password === confirmPasswordCtrl.value;
    const errors = { ...confirmPasswordCtrl.errors };

    if (isMatch) {
      delete errors['passwordMismatch'];
    } else {
      errors['passwordMismatch'] = true;
    }

    confirmPasswordCtrl.setErrors(Object.keys(errors).length ? errors : null);
    return isMatch ? null : { passwordMismatch: true };
  }
}
