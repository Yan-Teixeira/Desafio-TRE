import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Em um sistema real, você verificaria se o usuário está logado usando um AuthService
  const usuarioEstaLogado = true; 
  if (usuarioEstaLogado) {
    return true; 
  } else {
    alert('Acesso Negado! Você precisa estar logado para acessar esta página.');
    router.navigate(['/']); // Chuta o usuário de volta pra lista
    return false; 
  }
};