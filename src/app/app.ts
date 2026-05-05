import { Component, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { ProdutoList } from './components/produto-list/produto-list';
import { ProdutoForm } from './components/produto-form/produto-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, ProdutoForm, ProdutoList],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  nome = 'Lucas Fogaça'
}
