import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError} from 'rxjs/operators';
import { Pessoa} from '../models/pessoa.model';
import { environment } from '../../environments/environment'; 

@Injectable({
  providedIn: 'root'
})
export class PessoaService {
  // Coloquei https:// na frente, assumindo que a API tenha certificado SSL
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  // C - Create
  criarPessoa(pessoa: Pessoa): Observable<Pessoa> {
    return this.http.post<Pessoa>(this.apiUrl, pessoa);
  }

  // R - Read (Listar todas)
  listarPessoas(offset: number = 0): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?offset=${offset}`).pipe(
      catchError(this.handleError)
    );
  }

  // U - Atualizar
  atualizarPessoa(cpf: string, pessoa: Pessoa): Observable<Pessoa> {
    return this.http.put<Pessoa>(`${this.apiUrl}${cpf}`, pessoa).pipe(
      catchError(this.handleError)
    );
  }

  // D - Deletar
  deletarPessoa(cpf: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}${cpf}`).pipe(
      catchError(this.handleError)
    );
  }

  buscarPorCpf(cpf: string): Observable<Pessoa> {
    return this.http.get<Pessoa>(`${this.apiUrl}${cpf}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ocorreu um erro desconhecido!';
    if (error.error instanceof ErrorEvent) {
      // Erro no lado do cliente ou rede
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro retornado pelo backend (ex: 400, 404, 500)
      errorMessage = `Código do Erro: ${error.status}\nMensagem: ${error.message}`;
    }
    console.error(errorMessage);
    // Retorna um observable com a mensagem de erro para o componente lidar
    return throwError(() => new Error('Falha na comunicação com a API. Verifique os dados e tente novamente.'));
  }
  
}