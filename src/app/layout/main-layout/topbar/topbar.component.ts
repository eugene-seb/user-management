import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { AuthService } from '../../../core/auth/auth.service';

// PrimeNG
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    FormsModule,
    IconFieldModule,
    InputIconModule,
    ButtonModule,
    AvatarModule,
    InputTextModule,
    BadgeModule,
    TooltipModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="h-16 bg-white dark:bg-gray-900 border-b border-gray-200
               dark:border-gray-700 flex items-center px-6 gap-4 shadow-sm"
    >
      <!-- Page title (left) -->
      <div class="flex items-center gap-3 min-w-44">
        <button
          class="text-gray-400 hover:text-gray-600 transition-colors lg:hidden"
          (click)="sidebarToggle.emit()"
        >
          <i class="pi pi-bars text-xl"></i>
        </button>
        <div class="hidden lg:block">
          <p class="text-xs text-gray-400 dark:text-gray-500 font-medium leading-none">User</p>
          <p class="text-sm font-bold text-gray-800 dark:text-gray-100 leading-tight">Management</p>
        </div>
      </div>

      <!-- Search bar (center) -->
      <div class="flex-1 max-w-md">
        <p-iconfield>
          <p-inputicon class="pi pi-search" />
          <input
            pInputText
            type="text"
            [(ngModel)]="searchTerm"
            placeholder="Search users, emails, roles..."
            class="w-full text-sm bg-gray-50 focus:bg-white transition-colors"
          />
        </p-iconfield>
      </div>

      <!-- Right section -->
      <div class="flex items-center gap-4 ml-auto">
        <!-- Status indicator -->
        <div class="hidden md:flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span class="text-xs font-medium text-gray-600 dark:text-gray-400">Status: Online</span>
        </div>

        <!-- Notification bell -->
        <button
          class="relative text-gray-400 hover:text-gray-600 transition-colors"
          pTooltip="Notifications"
        >
          <i class="pi pi-bell text-xl"></i>
          <span
            class="absolute -top-1 -right-1 w-2 h-2 bg-red-500
                       rounded-full border-2 border-white"
          ></span>
        </button>

        <!-- Mail -->
        <button class="text-gray-400 hover:text-gray-600 transition-colors" pTooltip="Messages">
          <i class="pi pi-envelope text-xl"></i>
        </button>

        <!-- Divider -->
        <div class="w-px h-6 bg-gray-200 dark:bg-gray-700"></div>

        <!-- User info + avatar -->
        @if (auth.currentUser(); as user) {
          <div class="flex items-center gap-3 cursor-pointer group">
            <div class="hidden md:flex flex-col items-end">
              <span class="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-none">
                {{ user.email }}
              </span>
              <span
                class="text-xs font-bold tracking-widest text-gray-400
             dark:text-gray-500 uppercase mt-0.5"
              >
                {{ user.role === 'admin' ? 'Super Admin' : 'Viewer' }}
              </span>
            </div>
            <p-avatar
              [label]="user.email[0].toUpperCase()"
              shape="circle"
              class="bg-blue-600 text-white font-bold
                          ring-2 ring-blue-100 cursor-pointer"
            />
          </div>
        }

        <!-- Dark mode toggle -->
        <p-button
          [icon]="theme.icon()"
          [text]="true"
          severity="secondary"
          [pTooltip]="theme.tooltip()"
          (onClick)="theme.toggle()"
        />

        <!-- Logout -->
        <p-button
          icon="pi pi-sign-out"
          [text]="true"
          severity="secondary"
          pTooltip="Logout"
          (onClick)="auth.logout()"
        />
      </div>
    </header>
  `,
})
export class TopbarComponent {
  readonly auth = inject(AuthService);
  readonly theme = inject(ThemeService);
  readonly sidebarToggle = output<void>();
  searchTerm = '';
}
