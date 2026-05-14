import { Component, signal, inject } from '@angular/core';
import {
  AbstractControl, FormControl, FormGroup,
  ReactiveFormsModule, ValidationErrors, Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { NotificationService } from '../../services/notification.service';

const matchPasswordValidator = (c: AbstractControl): ValidationErrors | null => {
  const pw = c.get('password')?.value;
  const cf = c.get('confirm')?.value;
  return pw === cf ? null : { notSame: true };
};

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private auth = inject(AuthService);
  private router = inject(Router);
  private notify = inject(NotificationService);

  readonly submitted = signal(false);
  readonly isLoading = signal(false);

  signupForm = new FormGroup(
    {
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      confirm: new FormControl('', [Validators.required]),
    },
    { validators: matchPasswordValidator },
  );

  get f() { return this.signupForm.controls; }

  get passwordMismatch(): boolean {
    return this.signupForm.errors?.['notSame'] === true &&
      (this.f['confirm'].dirty || this.submitted());
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.signupForm.invalid) return;
    this.isLoading.set(true);

    const { name, email, password } = this.signupForm.value;

    this.auth.signup(name!, email!, password!).subscribe({
      next: (user) => {
        this.isLoading.set(false);
        this.auth.setUser(user);
        this.notify.showSuccess(`Account created! Welcome, ${user.name}!`);
        this.router.navigate(['/home']);
      },
      error: () => {
        this.isLoading.set(false);
        this.notify.showError('Signup failed. Please try again.');
      },
    });
  }
}
