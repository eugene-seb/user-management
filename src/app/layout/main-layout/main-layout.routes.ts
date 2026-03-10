import { Routes } from '@angular/router';
import { MainLayoutComponent } from './main-layout.component';
import { authGuard } from '../../core/guards/auth.guard';

export const MAIN_LAYOUT_ROUTES: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'users',
        //loadChildren: () => import('../../features/users/routes').then((r) => r.USERS_ROUTES),
      },
    ],
  },
];
