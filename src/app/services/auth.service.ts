import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';

interface Credentials {
  email: string;
  password: string;
}

export interface User {
  token: string;
  role: {
    id: number;
    nombre: string;
    created_at: string | null;
    updated_at: string | null;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/api';
  private roleSubject = new BehaviorSubject<string | null>(this.getCurrentUserRole()); // Observador para cambios de rol
  private loggedInSubject = new BehaviorSubject<boolean>(this.checkToken()); // Observador del estado de sesión
  loggedIn$ = this.loggedInSubject.asObservable(); // Observable para otros componentes
  
  // Comprueba si hay token en el localStorage
  private checkToken(): boolean {
    return !!localStorage.getItem('authToken');
  }
  
  constructor(private http: HttpClient, private router: Router) {
    // Verificar el estado del inicio de sesión en tiempo real
    this.loggedIn$.subscribe((isLoggedIn) => {
      console.log('Estado de inicio de sesión:', isLoggedIn);
    });
  }

  login(credentials: Credentials): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (response.token) {
          localStorage.setItem('authToken', response.token);
          localStorage.setItem('userRole', response.role.nombre);
          this.loggedInSubject.next(true); // Actualiza el estado de sesión
        }
        this.redirectBasedOnRole();
      }),
      catchError((error) => {
        return throwError(() => error);
      })
    );
  }
  

  getCurrentUserRole(): string | null {
    return localStorage.getItem('userRole');
  }

  getCurrentUserRole$(): Observable<string | null> {
    return this.roleSubject.asObservable(); // Observable para el frontend
  }

  private setRole(role: any) {
    const roleName = typeof role === 'object' && role.nombre ? role.nombre : role;
    console.log('Estableciendo rol:', roleName); // Depuración
    localStorage.setItem('userRole', roleName);
    this.roleSubject.next(roleName); // Emite el nuevo rol
  }

  redirectBasedOnRole(): void {
    const role = this.getCurrentUserRole();
    console.log('Rol obtenido en redirectBasedOnRole:', role);
  
    if (role === 'Superadministrador') {
      this.router.navigate(['/admin']).then(
        () => console.log('Redirección a /admin completada'),
        (err) => console.error('Error en la redirección a /admin:', err)
      );
    } else {
      this.router.navigate(['/']).then(
        () => console.log('Redirección a / completada'),
        (err) => console.error('Error en la redirección a /:', err)
      );
    }
  }

  private setToken(token: string) {
    localStorage.setItem('token', token);
  }

  isSuperAdmin(): boolean {
    return this.getCurrentUserRole() === 'superadministrador';
  }

  isAdmin(): boolean {
    return this.getCurrentUserRole() === 'administrador';
  }

  isPeriodista(): boolean {
    return this.getCurrentUserRole() === 'periodista';
  }

  isVisitante(): boolean {
    return this.getCurrentUserRole() === 'visitante';
  }

  isAdminRole(): boolean {
    const role = this.getCurrentUserRole();
    return role === 'superadministrador' || role === 'administrador' || role === 'periodista';
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    this.loggedInSubject.next(false); // Emite el nuevo estado de sesión
    this.router.navigate(['/']); // Redirige a la página principal
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Método para solicitar un enlace de recuperación
  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }
}
