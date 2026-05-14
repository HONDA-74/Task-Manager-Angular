import { Component, signal, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  private notify = inject(NotificationService);


  readonly serverError = signal('');
  readonly isLoading = signal(false);

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    this.serverError.set('');
    this.isLoading.set(true);

    const { email, password } = form.value;

    this.auth.login(email).subscribe({
      next: (users) => {
        this.isLoading.set(false);
        const matchedUser = users.find(u => this.auth.validatePassword(u, password));

        if (!matchedUser) {
          this.serverError.set('Invalid email or password.');
          this.notify.showError('Login failed — invalid credentials.');
        } else {
          this.auth.setUser(matchedUser);
          this.notify.showSuccess(`Welcome back, ${matchedUser.name}!`);
          this.router.navigateByUrl('/home');
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.serverError.set('Server error. Please try again.');
        this.notify.showError('Cannot reach server. Is JSON Server running?');
      },
    });
  }
}
