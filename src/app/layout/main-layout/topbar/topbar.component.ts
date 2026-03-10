import { TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [ButtonModule, AvatarModule, TagModule, TitleCasePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="h-16 bg-white border-b border-gray-200 flex items-center
                   justify-between px-6 shadow-sm"
    >
      <!-- Left: toggle + app name -->
      <div class="flex items-center gap-3">
        <button
          class="text-gray-500 hover:text-gray-700 transition-colors"
          (click)="sidebarToggle.emit()"
        >
          <i class="pi pi-bars text-xl"></i>
        </button>
        <span class="font-semibold text-gray-700 hidden md:block"> User Management </span>
      </div>

      <!-- Right: role badge + user info + logout -->
      <div class="flex items-center gap-4">
        @if (auth.currentUser(); as user) {
          <p-tag
            [value]="user.role | titlecase"
            [severity]="user.role === 'admin' ? 'success' : 'info'"
          />
          <div class="hidden md:flex flex-col items-end">
            <span class="text-sm font-medium text-gray-700">{{ user.email }}</span>
          </div>
          <p-avatar
            [label]="user.email[0].toUpperCase()"
            shape="circle"
            styleClass="bg-blue-100 text-blue-700 font-bold"
          />
        }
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
  readonly sidebarToggle = output<void>();
}
