import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio-component/inicio-component';
import { CadastroComponente } from './paginas/cadastro-componente/cadastro-componente';
import { LoginComponent } from './paginas/login-componente/login-componente';
import { authGuard } from './core/guards/auth-guard';
import { DashboardComponent } from './paginas/admin/dashboard.component/dashboard.component';
import { EsqueceuSenhaComponente } from './paginas/esqueceu-senha-componente/esqueceu-senha-componente';
import { WslComponente } from './paginas/wsl-componente/wsl-componente';
import { BodyBoardComponente } from './paginas/body-board-componente/body-board-componente';
import { AspiComponente } from './paginas/aspi-componente/aspi-componente';
import { ArtigoForm } from './paginas/artigo-form/artigo-form';
import { PraiaFormComponent } from './paginas/admin/praia-form.component/praia-form.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },

  { path: 'inicio', component: InicioComponent },

  { path: 'login', component: LoginComponent },

  { path: 'cadastro', component: CadastroComponente },

  { path: 'esqueceu-senha', component: EsqueceuSenhaComponente },

  { path: 'paginas/wsl-componente', component: WslComponente },

  { path: 'paginas/body-board-componente', component: BodyBoardComponente },

  { path: 'paginas/aspi-componente', component: AspiComponente },

  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      { path: 'cadastrar', component: PraiaFormComponent },
      { path: 'editar/:id', component: PraiaFormComponent }
    ]
  }
];



