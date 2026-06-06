import { Component, signal, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';

  isSubmitting = signal(false);
  error = signal<string | null>(null);

  onSubmit(e: Event): void {
    e.preventDefault();
    if (!this.firstName || !this.lastName || !this.email || !this.password || !this.confirmPassword) {
      this.error.set('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error.set('Les mots de passe ne correspondent pas.');
      return;
    }

    this.isSubmitting.set(true);
    this.error.set(null);

    setTimeout(() => {
      const success = this.auth.register(
        this.firstName,
        this.lastName,
        this.email,
        this.phone,
        this.password
      );

      this.isSubmitting.set(false);

      if (success) {
        this.router.navigate(['/compte']);
      } else {
        this.error.set('Un compte existe déjà avec cette adresse email.');
      }
    }, 800);
  }
}
