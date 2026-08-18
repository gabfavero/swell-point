import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbarnt } from './compartilhados/navbarnt/navbarnt';
import { FooterComponent } from "./paginas/footer-component/footer-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbarnt, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Swell-Point');
}
