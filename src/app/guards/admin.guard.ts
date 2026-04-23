import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    const role = this.authService.getCurrentUserRole();
    console.log('Guard evaluando rol:', role); // Depuración
  
    if (role === 'Superadministrador' || role === 'Administrador' || role === 'Periodista') {
      console.log('Acceso permitido al rol:', role);
      return true;
    }
  
    console.log('Acceso denegado. Redirigiendo a la página de inicio.');
    this.router.navigate(['/']).then(() => {
      console.log('Redirigido a la página de inicio desde el guard');
    });
    return false;
  }
}
