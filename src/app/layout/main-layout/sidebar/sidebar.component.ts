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
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  readonly expanded = input<boolean>(true);
  private readonly auth = inject(AuthService);

  private readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'pi pi-th-large', route: '/dashboard' },
    { label: 'Users', icon: 'pi pi-users', route: '/users' },
    { label: 'Create User', icon: 'pi pi-user-plus', route: '/users/create', adminOnly: true },
  ];

  visibleItems(): NavItem[] {
    const isAdmin = this.auth.isAdmin();
    return this.navItems.filter((i) => !i.adminOnly || isAdmin);
  }
}
