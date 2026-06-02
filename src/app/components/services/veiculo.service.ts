import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Veiculo } from '../models/veiculo';

@Injectable({
  providedIn: 'root'
})
export class VeiculoService {
  private readonly apiUrl = 'http://localhost:3000/veiculos';
  private readonly http = inject(HttpClient);

  listar(): Observable<Veiculo[]> {
    return this.http.get<Veiculo[]>(this.apiUrl);
  }

  criar(veiculo: Veiculo): Observable<Veiculo> {
    return this.http.post<Veiculo>(this.apiUrl, veiculo);
  }

  atualizar(veiculo: Veiculo, id: number | string): Observable<Veiculo> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<Veiculo>(url, veiculo);
  }

  deletar(id: number | string): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }
}
