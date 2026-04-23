import { Routes } from '@angular/router';
import { PessoaListComponent } from './components/pessoa-list/pessoa-list.component';
import { PessoaFormComponent } from './components/pessoa-form/pessoa-form.component';
import { authGuard } from './guards/auth.guard-guard';

export const routes: Routes = [
  { path: '', component: PessoaListComponent }, // Rota principal (Lista)
  { path: 'novo', component: PessoaFormComponent, canActivate: [authGuard] }, 
  { path: 'editar/:cpf', component: PessoaFormComponent, canActivate: [authGuard] }, 
  { path: '**', redirectTo: '' }
];