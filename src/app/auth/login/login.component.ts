import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [FormsModule, CommonModule],
})
export class LoginComponent {
  // Variables de formulario
  credentials = { email: '', password: '' };
  email = ''; // Correo para el modal de recuperación
  loginError = '';
  successMessage = '';
  errorMessage = '';
  isLoading = false;

  // Banderas para controlar la visibilidad de los modales
  isLoginModalVisible = true;
  isForgotPasswordModalVisible = false;
  message: string | undefined;

  constructor(private authService: AuthService, private router: Router) {}

  // Método para iniciar sesión
  login(): void {
    this.isLoading = true;
    this.authService.login(this.credentials).subscribe({
      next: () => {
        console.log('Login exitoso');
        this.isLoading = false;
        this.closeAllModals();
        this.authService.redirectBasedOnRole();
      },
      error: (err) => {
        console.error('Error en el login:', err);
        this.loginError = 'Error en el inicio de sesión. Verifica tus credenciales.';
        this.isLoading = false;
      },
    });
  }

  // Método para enviar el enlace de recuperación de contraseña
  sendResetLink(): void {
    this.isLoading = true;
    this.authService.forgotPassword(this.email).subscribe({
      next: () => {
        this.message = "Correo enviado exitosamente.";
        this.successMessage = 'Se ha enviado un enlace de recuperación a tu correo.';
        this.errorMessage = '';
        this.isLoading = false;
        this.closeAllModals();
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error al enviar el enlace de recuperación:', err);
        this.successMessage = '';
        this.errorMessage = 'Hubo un error al enviar el enlace de recuperación.';
        this.isLoading = false;
      },
    });
  }

  // Abrir el modal de inicio de sesión
  openLoginModal(): void {
    this.isLoginModalVisible = true;
    this.isForgotPasswordModalVisible = false;
  }

  openRegister() {
    this.router.navigate(['/register']); // Redirige al componente de registro
  }

  // Abrir el modal de recuperación de contraseña
  openForgotPasswordModal(): void {
    this.isLoginModalVisible = false;
    this.isForgotPasswordModalVisible = true;
  }

  // Cerrar todos los modales
  closeAllModals(): void {
    this.isLoginModalVisible = false;
    this.isForgotPasswordModalVisible = false;
  }

    // Navegar al home
    navigateToHome() {
      this.router.navigate(['/']);
    }
}
