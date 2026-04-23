import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { PessoaService } from '../../services/pessoa.service';
import { Pessoa } from '../../models/pessoa.model';

@Component({
  selector: 'app-pessoa-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './pessoa-list.component.html',
  styleUrls: ['./pessoa-list.component.css'] 
})
export class PessoaListComponent implements OnInit {
  pessoas: Pessoa[] = [];
  pessoasFiltradas: Pessoa[] = [];
  termoPesquisa: string = '';
  cpfExpandido: string | null = null;
  offsetAtual: number = 0;
  limitePorPagina: number = 25; 
  temMaisPaginas: boolean = false;

  constructor(
    private pessoaService: PessoaService, 
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  toggleExpandir(cpf: string): void {
    if (this.cpfExpandido === cpf) {
      this.cpfExpandido = null;
    } else {
      this.cpfExpandido = cpf;
    }
  }

  ngOnInit(): void {
    this.carregarPessoas();
  }

  carregarPessoas(): void {

    this.pessoaService.listarPessoas(this.offsetAtual).subscribe({
      next: (dados: any) => {
        const listaReal = dados.items ? dados.items : dados;
        
       
        listaReal.sort((a: any, b: any) => {
          const nomeA = a.nome ? String(a.nome) : '';
          const nomeB = b.nome ? String(b.nome) : '';
          return nomeA.localeCompare(nomeB);
        });
        
        this.pessoas = listaReal;
        this.pessoasFiltradas = listaReal;
        

        this.temMaisPaginas = dados.hasMore || false; 
        
        this.cpfExpandido = null;

        this.cdr.detectChanges(); 
      },
      error: (err) => console.error('Erro ao carregar pessoas', err)
    });
  }

  proximaPagina(): void {
    if (this.temMaisPaginas) {
      this.offsetAtual += this.limitePorPagina; 
      this.carregarPessoas(); 
    }
  }

  paginaAnterior(): void {
    if (this.offsetAtual >= this.limitePorPagina) {
      this.offsetAtual -= this.limitePorPagina; // Volta 25 itens
      this.carregarPessoas(); // Busca a nova lista
    }
  }

  filtrar(): void {
    const termo = this.termoPesquisa.toLowerCase();
    this.pessoasFiltradas = this.pessoas.filter(p => 
      p.nome.toLowerCase().includes(termo) || 
      p.cpf.toString().includes(termo)
    );
  }

  
  editar(cpf: string | number): void {
    this.router.navigate(['/editar', String(cpf)]);
  }

  
  excluir(cpf: string | number): void {

    const usuarioTemPermissao = true;
    if (!usuarioTemPermissao) {
      alert('Acesso Negado: Apenas administradores logados podem excluir colaboradores.');
      return; 
    }

    if (confirm('Tem certeza que deseja excluir este registro?')) {
      this.pessoaService.deletarPessoa(String(cpf)).subscribe({
        next: () => {
          alert('Pessoa excluída com sucesso!');
          this.carregarPessoas();
        },
        error: (err) => alert('Erro ao excluir: ' + err.message)
      });
    }
  }
}