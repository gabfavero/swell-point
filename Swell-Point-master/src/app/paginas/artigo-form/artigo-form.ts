import { Component, inject, OnInit } from '@angular/core';
import { ArtigoPraias } from '../../core/services/artigo.praias';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-artigo-form',
  imports: [ReactiveFormsModule],
  templateUrl: './artigo-form.html',
  styleUrl: './artigo-form.css',
})
export class ArtigoForm implements OnInit {

artigoPraias = inject(ArtigoPraias)
activatedRoute = inject(ActivatedRoute)
router = inject(Router)

imagemSelecionada: File | null = null
  id: any

  artigoForm = new FormGroup({
    name: new FormControl("", [Validators.required]),
    description: new FormControl("", [Validators.required]),
  })

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.paramMap.get("id")
    if (this.id) {
      this.artigoPraias.getById(this.id).subscribe({
        next: (res) => {
          this.artigoForm.patchValue({
            name: res.name,
            description: res.description,
          })
        }
      })
    }
  }
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.imagemSelecionada = input.files?.[0] ?? null
  }

  onSubmit(): void {
    const formData = new FormData();
    const values = this.artigoForm.value;

    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, String(value))
    });

    if (this.imagemSelecionada) {
      formData.append("imagem", this.imagemSelecionada)
    }


    if (this.id) {
      this.artigoPraias.atualiza(formData, this.id).subscribe({
        next: () => {
          alert("Atualizado com sucesso!")
          this.router.navigate(['/admin/dashboard'])
        }, error: (err) => {
          alert(err.error.error)
        }
      })
    } else {
      this.artigoPraias.cadastro(formData).subscribe({
        next: () => {
          alert("Publicado com sucesso!");
          this.router.navigate(['/admin/dashboard'])
        }, error: (err) => {
          alert(err.error.error)
        }
      })
    }

  }

}
