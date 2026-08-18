import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbarnt } from '../../compartilhados/navbarnt/navbarnt';
import { FooterComponent } from "../footer-component/footer-component";
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { ArtigoPraias } from '../../core/services/artigo.praias';


@Component({
  selector: 'app-inicio-component',
  imports: [Navbarnt, FooterComponent, RouterLink, CarouselModule],
  templateUrl: './inicio-component.html',
  styleUrl: './inicio-component.css',
})
export class InicioComponent implements OnInit {

  artigoService = inject(ArtigoPraias);
  artigos = signal<any[]>([]);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadArtigos();
  }

  loadArtigos(): void {
    this.isLoading.set(true);
    this.artigoService.getAll().subscribe({
      next: (res: any) => {
        this.artigos.set(res.data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

}