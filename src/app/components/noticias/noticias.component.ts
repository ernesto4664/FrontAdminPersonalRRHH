import { Component } from '@angular/core';

@Component({
  selector: 'app-noticias',
  template: `<h1>Página de Noticias</h1>`,
  standalone: true,
})
export class NoticiasComponent {
  constructor() {
    console.log('NoticiasComponent se ha cargado');
  }
}
