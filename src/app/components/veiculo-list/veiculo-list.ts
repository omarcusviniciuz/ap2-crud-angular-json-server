import { Component, inject, ChangeDetectorRef, OnInit, Output, EventEmitter } from '@angular/core';
import { VeiculoService } from '../services/veiculo.service';
import { Veiculo } from '../models/veiculo';

@Component({
  selector: 'app-veiculo-list',
  standalone: true,
  templateUrl: './veiculo-list.html',
  styleUrls: ['./veiculo-list.css'],
})
export class VeiculoList implements OnInit {
  private readonly veiculoService = inject(VeiculoService);
  private readonly cdr = inject(ChangeDetectorRef);
  
  veiculos: Veiculo[] = [];
  carregando = true;

  @Output() editarClick = new EventEmitter<Veiculo>();

  ngOnInit() {
    this.carregarVeiculos();
  }

  carregarVeiculos(): void {
    this.carregando = true;
    this.cdr.detectChanges();

    this.veiculoService.listar().subscribe({
      next: (dados) => {
        this.veiculos = dados;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar veículos:', erro);
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  editar(veiculo: Veiculo): void {
    // Emitir o evento para carregar no formulário
    this.editarClick.emit(veiculo);
  }

  excluir(veiculo: Veiculo): void {
    if (!veiculo.id) {
      return;
    }

    const confirmou = confirm(`Tem certeza que deseja excluir o veículo "${veiculo.marca} ${veiculo.modelo}"?`);
    if (!confirmou) {
      return;
    }

    this.veiculoService.deletar(veiculo.id).subscribe({
      next: () => this.carregarVeiculos(),
      error: (erro) => console.error('Erro ao excluir veículo:', erro)
    });
  }
}
