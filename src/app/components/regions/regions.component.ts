import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-regions',
  templateUrl: './regions.component.html',
  styleUrls: ['./regions.component.scss'],
  standalone: true,
  imports: [HttpClientModule, CommonModule]
})
export class RegionsComponent implements OnInit {
  regions: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Cargar todas las regiones con sus comunas desde la API
    this.http.get('http://localhost:8000/api/v1/regions').subscribe({
      next: (data: any) => {
        this.regions = data;
      },
      error: (error) => console.error('Error al obtener regiones:', error),
    });
  }
}
