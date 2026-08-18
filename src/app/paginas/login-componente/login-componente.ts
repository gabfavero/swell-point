import { Component, inject } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from "@angular/forms";

@Component({
  selector: 'app-login-componente',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login-componente.html',
  styleUrl: './login-componente.css',
})
export class LoginComponent {

  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm = new FormGroup({
    email: new FormControl("", [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl("", [
      Validators.required
    ])
  });

  onsubmit(): void {

    if (this.loginForm.invalid) {
      return;
    }

    const { email, password } = this.loginForm.getRawValue();

    this.authService.login(email!, password!).subscribe({

      next: () => {

        alert("Login realizado com sucesso! 🎉");

        this.router.navigate(['/inicio']);

      },

      error: (err) => {

        alert(err.error.error);

      }

    });

  }

}