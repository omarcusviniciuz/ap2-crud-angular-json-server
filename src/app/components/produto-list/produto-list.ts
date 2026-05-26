import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { ProdutoService } from '../services/produto.service';
import { Produto } from '../../models/produto';

@Component({
  selector: 'app-produto-list',
  templateUrl: './produto-list.html',
  styleUrls: ['./produto-list.css'],
})
export class ProdutoList implements OnInit {
  private readonly produtosService = inject(ProdutoService);
  private readonly cdr = inject(ChangeDetectorRef);
  produtos: Produto[] = [];
  carregando = true;

  ngOnInit() {
    this.corregarProdutos();
  }

  corregarProdutos(): void {
    this.produtosService.listar().subscribe({
      next: (dados) => (this.produtos = dados),
      error: (erro) => console.error('Erro ao carregar produtos:', erro),
      complete: () => {
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  editar(produto: Produto): void {
    if (!produto.id) {
      return;
    }

    this.produtosService.atualizar({ ...produto }, produto.id).subscribe({
      next: () => this.corregarProdutos(),
      error: (erro) => console.error('Erro ao atualizar produto:', erro)
    });
  }

  excluir(produto: Produto): void {
    if (!produto.id) {
      return;
    }

    this.produtosService.deletar(produto.id).subscribe({
      next: () => this.corregarProdutos(),
      error: (erro) => console.error('Erro ao excluir produto:', erro)
    });
  }
}


    