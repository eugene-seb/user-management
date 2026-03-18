import { Routes } from '@angular/router';
import { roleGuard } from '../../core/guards/role.guard';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/user-list.page').then(c => c.UserListPage)
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/user-create.page').then(c => c.UserCreatePage),
    data: { role: 'admin' },
    canActivate: [roleGuard]
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/user-detail.page').then(c => c.UserDetailPage)
  }
];