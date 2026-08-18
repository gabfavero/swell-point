import { Component, inject } from '@angular/core';
import { ArtigoPraias } from '../../../core/services/artigo.praias';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-praia-form.component',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './praia-form.component.html',
  styleUrl: './praia-form.component.css',
})
export class PraiaFormComponent {

  praiaService = inject(ArtigoPraias);
  router = inject(Router)
  activatedRoute = inject(ActivatedRoute)
  imagemSelecionada: File | null = null;
  id: any


  praiaForm = new FormGroup({
    name: new FormControl('', Validators.required),
    description: new FormControl('', Validators.required)
  });

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.paramMap.get("id")
    if (this.id) {
      this.praiaService.getById(this.id).subscribe({
        next: (res) => {
          this.praiaForm.patchValue({
            name: res.data.name,
            description: res.data.description,
          })
        }
      })
    }
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.imagemSelecionada = input.files?.[0] ?? null;
  }

  onSubmit(): void {
    if (this.praiaForm.invalid) {
      alert('Preencha todos os campos.');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.praiaForm.value.name!);

    formData.append('description', this.praiaForm.value.description!);

    if (this.imagemSelecionada) {
      formData.append('image', this.imagemSelecionada);
    }

    if (this.id) {
      this.praiaService.atualiza(formData, this.id).subscribe({
        next: () => {
          alert('Praia publicada com sucesso!');
          this.router.navigate(['/admin/dashboard'])
        },
        error: (err) => {
          console.error(err);
          alert('Erro ao publicar.');
        }

      });
    } else {
      this.praiaService.cadastro(formData).subscribe({
        next: () => {
          alert('Praia publicada com sucesso!');
          this.router.navigate(['/admin/dashboard'])
        },
        error: (err) => {
          console.error(err);
          alert('Erro ao publicar.');
        }

      });
    }


  }
}
