import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { LoginComponent } from '../../auth/login/login.component';

@Component({
  standalone: true,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [LoginComponent, CommonModule],
})
export class HeaderComponent implements OnInit {
  showLoginModal = false;
  isLoggedIn = false; // Variable local para el estado de inicio de sesión

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    this.authService.loggedIn$.subscribe((loggedIn) => {
      this.isLoggedIn = loggedIn;
      console.log('¿Usuario logueado?:', this.isLoggedIn);
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
