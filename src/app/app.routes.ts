import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { AgendaDetailComponent } from './pages/agenda-detail/agenda-detail.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { PrivatePageComponent } from './pages/private-page/private-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'agenda', pathMatch: 'full' },
  {
   path: 'agenda',
   loadComponent: () =>
    import('./pages/agenda-page/agenda-page.component')
      .then(m => m.AgendaPageComponent)
  },
  { path: 'agenda/:id', component: AgendaDetailComponent },
  { path: 'login', component: LoginPageComponent },
  {
    path: 'privado',
    component: PrivatePageComponent,
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: 'agenda' },
];