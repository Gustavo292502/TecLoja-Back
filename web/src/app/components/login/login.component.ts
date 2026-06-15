import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = signal<string | null>(null);
  carregando = signal(false);

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    senha: ['', [Validators.required]]
  });

  onSubmit(): void {
    if (this.form.invalid) return;

    this.errorMessage.set(null);
    this.carregando.set(true);

    const { username, senha } = this.form.getRawValue();

    this.authService.login(username, senha).subscribe({
      next: () => {
        this.carregando.set(false);
        this.router.navigate(['/']);
      },
      error: () => {
        this.carregando.set(false);
        this.errorMessage.set('Usuário ou senha inválidos.');
      }
    });
  }
}
