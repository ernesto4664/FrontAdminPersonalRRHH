import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-comunas',
  standalone: true,
  templateUrl: './comunas.component.html',
  styleUrls: ['./comunas.component.scss'],
  imports: [HttpClientModule, CommonModule]
})
export class ComunasComponent implements OnInit {
  comunas: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Cargar todas las comunas desde la API
    this.http.get('http://localhost:8000/api/v1/comunas').subscribe({
      next: (data: any) => {
        this.comunas = data;
      },
      error: (error) => console.error('Error al obtener comunas:', error),
    });
  }
}
