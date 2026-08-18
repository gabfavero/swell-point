import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ArtigoPraias {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'https://api-senai-angular.vercel.app/api/swell-point/beaches';

  getAll(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  cadastro(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }

  getById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  atualiza(formData: FormData, id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, formData);
  }

  deleta(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}