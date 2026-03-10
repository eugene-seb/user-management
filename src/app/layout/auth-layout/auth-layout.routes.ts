import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './auth-layout.component';

export const AUTH_LAYOUT_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        //loadChildren: () => import('../../features/auth/routes').then((r) => r.AUTH_ROUTES),
      },
    ],
  },
];
