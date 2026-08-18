import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ArtigoPraias } from '../../../core/services/artigo.praias';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard.component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {

  artigoService = inject(ArtigoPraias);
  artigos = signal<any[]>([]);
  isLoading = signal(false);
  isDeleting = signal(false);
  imagemSelecionada: File | null = null;
  previewUrl: string | null = null;

  artigoForm = new FormGroup({
    name: new FormControl('',Validators.required),
    description: new FormControl('',Validators.required)
  });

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

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.imagemSelecionada = input.files?.[0] ?? null;
    if (this.imagemSelecionada) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
      };
      reader.readAsDataURL(this.imagemSelecionada);
    }
  }

  onSubmit(): void {
    if (this.artigoForm.invalid) {
      alert('Preencha todos os campos.');
      return;
    }

    const formData = new FormData();
    formData.append(
      'name',
      this.artigoForm.value.name!
    );
    formData.append(
      'description',
      this.artigoForm.value.description!
    );

    if (this.imagemSelecionada) {
      formData.append(
        'image',
        this.imagemSelecionada
      );
    }

    this.artigoService.cadastro(formData).subscribe({
      next: () => {
        alert('Praia publicada com sucesso!');
        this.artigoForm.reset();
        this.imagemSelecionada = null;
        this.previewUrl = null;
        this.loadArtigos();
      },

      error: (err) => {
        console.error(err);
        alert('Erro ao publicar.');
      }

    });

  }

  deletarArtigo(id: number): void {

    const confirmar = confirm(
      'Deseja excluir esta praia?'
    );

    if (!confirmar) {
      return;
    }

    this.isDeleting.set(true);
    this.artigoService.deleta(id).subscribe({
      next: () => {
        alert('Praia deletada com sucesso!');
        this.isDeleting.set(false);
        this.loadArtigos();
      },
      error: (err) => {
        console.error(err);
        alert('Erro ao deletar.');
        this.isDeleting.set(false);
      }

    });
  }
}