import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Produto } from '../models/produto';

@Injectable({
    providedIn: 'root'
})
export class ProdutoService {
  private readonly apiUrl = 'http://localhost:3000/api/produtos';
  private readonly http = inject(HttpClient);

  listar() : Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }

  criar(produto : Produto) : Observable<Produto> {
    return this.http.post<Produto>(this.apiUrl, produto);
  }

  atualizar(produto : Produto, id : number) : Observable<Produto> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<Produto>(url, produto);
  }

  deletar(id : number) : Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }//
}