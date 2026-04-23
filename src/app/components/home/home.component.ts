import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [HeaderComponent, FooterComponent],
})
export class HomeComponent implements OnInit {
  // Elimina cualquier lógica de redirección aquí para dejar la página pública
  ngOnInit(): void {}
}
