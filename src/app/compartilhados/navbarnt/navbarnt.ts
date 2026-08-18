import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbarnt',
  imports: [RouterLink],
  templateUrl: './navbarnt.html',
  styleUrl: './navbarnt.css',
})
export class Navbarnt {
  authService = inject(AuthService);
}
