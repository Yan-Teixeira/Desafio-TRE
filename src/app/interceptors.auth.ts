import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Clonamos a requisição original e adicionamos um cabeçalho de segurança simulado
  // Em um cenário real, você pegaria isso do localStorage após o login
  const token = 'simulacao-de-token-jwt-seguro-123'; 
  
  const requisicaoSegura = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
      'X-Requested-With': 'XMLHttpRequest' // Previne alguns tipos de ataques CSRF
    }
  });

  // 2. Enviamos a requisição e interceptamos qualquer erro de servidor
  return next(requisicaoSegura).pipe(
    catchError((erro) => {
      if (erro.status === 401) {
        console.error('Acesso Negado: Token inválido ou expirado.');
        // Aqui você redirecionaria para a tela de Login
      }
      return throwError(() => erro);
    })
  );
};