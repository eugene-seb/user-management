import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside
      class="h-full bg-gray-900 text-white flex flex-col transition-all duration-300"
      [class.w-64]="expanded()"
      [class.w-16]="!expanded()">

      <!-- Logo row -->
      <div class="h-16 flex items-center justify-center border-b border-gray-700 shrink-0">
        <i class="pi pi-users text-2xl text-blue-400"></i>
        @if (expanded()) {
          <span class="ml-3 font-bold text-lg tracking-wide">UMS</span>
        }
      </div>

      <!-- Nav items -->
      <nav class="flex-1 py-4 overflow-y-auto">
        @for (item of visibleItems(); track item.route) {
          <a
            [routerLink]="item.route"
            routerLinkActive="bg-blue-700 text-white"
            [routerLinkActiveOptions]="{ exact: false }"
            class="flex items-center gap-3 px-4 py-3 mx-2 rounded-lg
                   text-gray-300 hover:bg-gray-700 hover:text-white
                   transition-colors duration-150">
            <i [class]="item.icon + ' text-lg shrink-0'"></i>
            @if (expanded()) {
              <span class="text-sm font-medium">{{ item.label }}</span>
            }
          </a>
        }
      </nav>

      <!-- Footer -->
      @if (expanded()) {
        <div class="p-4 border-t border-gray-700 text-xs text-gray-500 text-center">
          Angular 20 · Enterprise
        </div>
      }
    </aside>
  `,
})
export class SidebarComponent {
  readonly expanded = input<boolean>(true);
  private readonly auth = inject(AuthService);

  private readonly navItems: NavItem[] = [
    { label: 'Users', icon: 'pi pi-users', route: '/users' },
    { label: 'Create User', icon: 'pi pi-user-plus', route: '/users/create', adminOnly: true },
  ];

  visibleItems(): NavItem[] {
    const isAdmin = this.auth.isAdmin();
    return this.navItems.filter((i) => !i.adminOnly || isAdmin);
  }
}
