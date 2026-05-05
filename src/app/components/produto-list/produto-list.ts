import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-produto-list',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './produto-list.html',
  styleUrls: ['./produto-list.css'],
})
export class ProdutoList {
  produtos = [
    { id: 1, nome: 'Produto 1', descricao: 'Descrição 1', preco: 10.0 },
    { id: 2, nome: 'Produto 2', descricao: 'Descrição 2', preco: 20.0 },
    { id: 3, nome: 'Produto 3', descricao: 'Descrição 3', preco: 30.0 },
  ];
}
