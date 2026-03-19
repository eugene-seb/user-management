import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./layout/auth-layout/auth-layout.routes').then(r => r.AUTH_LAYOUT_ROUTES)
  },
  {
    path: '',
    loadChildren: () =>
      import('./layout/main-layout/main-layout.routes').then(r => r.MAIN_LAYOUT_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'users'
  }
];