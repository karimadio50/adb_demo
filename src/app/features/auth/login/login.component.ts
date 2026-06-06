import { Component, signal, inject } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = '';
  password = '';
  isSubmitting = signal(false);
  error = signal<string | null>(null);

  onSubmit(e: Event): void {
    e.preventDefault();
    if (!this.email || !this.password) return;

    this.isSubmitting.set(true);
    this.error.set(null);

    setTimeout(() => {
      const success = this.auth.login(this.email, this.password);
      this.isSubmitting.set(false);

      if (success) {
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/compte';
        this.router.navigateByUrl(returnUrl);
      } else {
        this.error.set('Email ou mot de passe incorrect.');
      }
    }, 800);
  }
}
