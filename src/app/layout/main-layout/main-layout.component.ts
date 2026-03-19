import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent, ToastModule],
  providers: [MessageService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      <!-- Sidebar -->
      <app-sidebar [expanded]="sidebarExpanded()" />

      <!-- Main content area -->
      <div class="flex flex-col flex-1 overflow-hidden">
        <!-- Topbar -->
        <app-topbar (sidebarToggle)="toggleSidebar()" />

        <!-- Page content -->
        <main class="flex-1 overflow-y-auto p-6">
          <p-toast position="top-right" />
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  readonly sidebarExpanded = signal(true);
  toggleSidebar(): void {
    this.sidebarExpanded.update((v) => !v);
  }
}
