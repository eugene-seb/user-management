import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-gray-100 dark:bg-gray-950 flex items-center justify-center">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <i class="pi pi-users text-5xl text-blue-600"></i>
          <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-3">User Management</h1>
          <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Enterprise Angular 20 Reference
          </p>
        </div>
        <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
})
export class AuthLayoutComponent {}
