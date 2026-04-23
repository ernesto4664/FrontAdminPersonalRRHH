import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule]
})
export class ResetPasswordComponent {
  resetForm: FormGroup;
  token: string = '';
  showPasswordMismatch: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.token = this.route.snapshot.queryParams['token'];

    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    });
  }

  // Validación de contraseñas en tiempo real
  checkPasswordsMatch(): boolean {
    const password = this.resetForm.get('password')?.value;
    const confirmPassword = this.resetForm.get('confirmPassword')?.value;
    return password === confirmPassword;
  }

  onSubmit() {
    if (this.resetForm.valid && this.checkPasswordsMatch()) {
      const formData = this.resetForm.value;

      this.http.post('http://127.0.0.1:8000/api/reset-password', {
        email: formData.email,
        token: this.token,
        password: formData.password,
        password_confirmation: formData.confirmPassword
      }).subscribe({
        next: () => {
          alert('Contraseña restablecida con éxito');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error(err);
          alert(err.error?.message || 'Error al restablecer la contraseña');
        }
      });
    } else if (!this.checkPasswordsMatch()) {
      this.showPasswordMismatch = true;
    }
  }
}
