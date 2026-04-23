import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GestionUserService } from '../../../services/gestionuser.service';

@Component({
  selector: 'app-list-users',
  standalone: true,
  imports: [CommonModule], // IMPORTANTE: Importar CommonModule
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.scss'],
})
export class ListUsersComponent implements OnInit {
  users: any[] = []; // Aquí se almacenarán los usuarios
 

  constructor(private gestionUserService: GestionUserService, private router: Router) {}

  ngOnInit(): void {
    this.gestionUserService.getUsers().subscribe((data: any[]) => {
      this.users = data; // Almacena los usuarios obtenidos
      console.log(this.users);
    });
  }

  fetchUsers() {
    this.gestionUserService.getUsers().subscribe(
      (response) => {
        console.log('Usuarios:', response);
        this.users = response;
      },
      (error) => {
        console.error('Error al obtener los usuarios:', error);
      }
    );
  }

  editUser(id: number) {
    this.router.navigate([`/admin/edit-user/${id}`]);
  }

  deleteUser(id: number) {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      this.gestionUserService.deleteUser(id).subscribe({
        next: () => {
          alert('Usuario eliminado con éxito');
          this.fetchUsers();
        },
        error: (err) => {
          console.error('Error al eliminar usuario:', err);
          alert('No se pudo eliminar el usuario.');
        },
      });
    }
  }
}
