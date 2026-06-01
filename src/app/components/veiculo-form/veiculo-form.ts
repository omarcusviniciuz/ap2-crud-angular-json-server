import { ChangeDetectorRef, Component, EventEmitter, inject, Output } from '@angular/core';
import { VeiculoService } from '../services/veiculo.service';
import { Veiculo } from '../models/veiculo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-veiculo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './veiculo-form.html',
  styleUrl: './veiculo-form.css',
})
export class VeiculoForm {
  title = "Cadastrar Veículo";
  modoEdicao = false;

  veiculo: Veiculo = {
    marca: '',
    modelo: '',
    ano: new Date().getFullYear(),
    preco: 0,
    cor: '',
    disponivel: true
  };

  @Output() salvo = new EventEmitter<void>();
  
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly veiculoService = inject(VeiculoService);

  carregarParaEdicao(veiculoParaEditar: Veiculo): void {
    this.modoEdicao = true;
    this.title = "Editar Veículo";
    // Fazer uma cópia para não alterar diretamente na lista antes de salvar
    this.veiculo = { ...veiculoParaEditar };
    this.cdr.detectChanges();
  }

  cancelarEdicao(): void {
    this.limparFormulario();
  }

  limparFormulario(): void {
    this.modoEdicao = false;
    this.title = "Cadastrar Veículo";
    this.veiculo = {
      marca: '',
      modelo: '',
      ano: new Date().getFullYear(),
      preco: 0,
      cor: '',
      disponivel: true
    };
    this.cdr.detectChanges();
  }

  salvar(): void {
    if (this.modoEdicao && this.veiculo.id) {
      this.veiculoService.atualizar(this.veiculo, this.veiculo.id).subscribe({
        next: () => {
          this.limparFormulario();
          this.salvo.emit();
        },
        error: (erro) => console.error('Erro ao atualizar veículo:', erro),
      });
    } else {
      this.veiculoService.criar(this.veiculo).subscribe({
        next: () => {
          this.limparFormulario();
          this.salvo.emit();
        },
        error: (erro) => console.error('Erro ao cadastrar veículo:', erro),
      });
    }
  }
}
