import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './auth-layout.component';
import { noAuthGuard } from '../../core/guards/no-auth.guard';

export const AUTH_LAYOUT_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    canActivate: [noAuthGuard],
    children: [
      {
        path: '',
        loadChildren: () => import('../../features/auth/routes').then((r) => r.AUTH_ROUTES),
      },
    ],
  },
];
