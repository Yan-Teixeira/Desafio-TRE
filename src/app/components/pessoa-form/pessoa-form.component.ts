import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PessoaService } from '../../services/pessoa.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgxMaskDirective } from 'ngx-mask'; 

@Component({
  selector: 'app-pessoa-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgxMaskDirective, RouterModule],
  templateUrl: './pessoa-form.component.html',
  styleUrls: ['./pessoa-form.component.css']
})
export class PessoaFormComponent implements OnInit {
  pessoaForm!: FormGroup;
  cpfEdicao: string | null = null;

  constructor(
    private fb: FormBuilder,
    private pessoaService: PessoaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.inicalizarFormulario();

    this.cpfEdicao = this.route.snapshot.paramMap.get('cpf');

    if (this.cpfEdicao) {

      this.pessoaForm.get('cpf')?.disable(); // Desabilita o campo CPF para edição

      this.pessoaService.buscarPorCpf(this.cpfEdicao).subscribe({
        next: (pessoa) => {
          this.pessoaForm.patchValue(pessoa);
        },
        error: (err) => {
          alert('Erro ao carregar os dados para edição: ' + err.message);
          this.router.navigate(['/']);
        }
      });
    }
  }

  inicalizarFormulario(): void {
    this.pessoaForm = this.fb.group({
      cpf: ['', [Validators.required, Validators.minLength(11)]],
      rg: ['', Validators.required],
      nome: ['', [Validators.required, Validators.minLength(3)]],
      data_nasc: ['', Validators.required],
      idade: [''], 
      sexo: ['', Validators.required],
      signo: [''],
      mae: ['', Validators.required],
      pai: [''],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      celular: ['', Validators.required],
      telefone_fixo: [''],
      cep: ['', Validators.required],
      endereco: ['', Validators.required],
      numero: ['', Validators.required],
      bairro: ['', Validators.required],
      cidade: ['', Validators.required],
      estado: ['', Validators.required],
      altura: ['', Validators.required],
      peso: ['', Validators.required],
      tipo_sanguineo: ['', Validators.required],
      cor: ['', Validators.required]
    });
  }

  salvar(): void {
    if (this.pessoaForm.valid) {
      const dadosParaSalvar = this.pessoaForm.getRawValue();

      if (this.cpfEdicao) {
        this.pessoaService.atualizarPessoa(this.cpfEdicao, dadosParaSalvar).subscribe({
          next: () => {
            alert('Dados atualizados com sucesso!');
            this.router.navigate(['/']); 
          },
          error: (err) => alert('Erro ao atualizar: ' + err.message)
        });
      } else {
       
        const cpfLimpo = dadosParaSalvar.cpf;

        this.pessoaService.buscarPorCpf(cpfLimpo).subscribe({
         
          next: () => {
            alert(' Atenção: Este CPF já está cadastrado no sistema!');
          },
          
          // Se a busca der ERRO (ex: 404 Not Found), o CPF está livre para uso!
          error: (erroDaBusca : any) => {
            // Apenas para garantir que o erro é realmente de "Não encontrado"
            if (erroDaBusca.status === 404) {
              
              this.pessoaService.criarPessoa(dadosParaSalvar).subscribe({
                next: () => {
                  alert('Pessoa cadastrada com sucesso!');
                  this.router.navigate(['/']); 
                },
                error: (err) => alert('Erro ao cadastrar: ' + err.message)
              });

            } else {
              alert('Erro de conexão ao verificar o CPF. Tente novamente mais tarde.');
            }
          }
        });
      }
      
    } else {
      console.error('--- O FORMULÁRIO ESTÁ INVÁLIDO! VEJA OS CULPADOS ABAIXO ---');
      
      const controles = this.pessoaForm.controls;
      for (const nomeDoCampo in controles) {
        if (controles[nomeDoCampo].invalid) {
          console.warn(` Campo com problema: "${nomeDoCampo}"`);
          console.table(controles[nomeDoCampo].errors);
        }
      }

      this.pessoaForm.markAllAsTouched();
      alert('Formulário inválido! Prencha todos os campos corretamente antes de salvar.');
    }
  }
  
}