// src/app/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://127.0.0.1:8000/api'; // Cambia la URL según tu configuración

  constructor(private http: HttpClient) {}

  // Rutas Públicas
  getRegions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/regions`);
  }

  getComunas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/comunas`);
  }

  // Autenticación
  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {});
  }

  // CRUD para usuarios (solo para administradores)
  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`);
  }

  // Otros métodos para crear, actualizar y eliminar usuarios
  // ...
}
