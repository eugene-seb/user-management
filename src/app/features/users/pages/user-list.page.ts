import {
    ChangeDetectionStrategy,
    Component,
    inject,
    OnInit,
    ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { HasRoleDirective } from '../../../shared/directives/has-role.directive';
import { UserTableComponent } from '../components/user-table/user-table.component';
import { User, UserFilters } from '../models/user.model';
import { UserStore } from '../store/user.store';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-user-list-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [UserStore],
  imports: [
    RouterLink,
    FormsModule,
    UserTableComponent,
    ConfirmDialogComponent,
    PageHeaderComponent,
    HasRoleDirective,
    ButtonModule,
    SelectModule,
    InputTextModule,
    PaginatorModule,
    MessageModule,
  ],
  templateUrl: './user-list.page.html',
})
export class UserListPage implements OnInit {
  @ViewChild('confirmDialog') confirmDialog!: ConfirmDialogComponent;

  readonly store = inject(UserStore);

  searchTerm = '';
  selectedRole = '';
  selectedStatus = '';

  readonly roleOptions = [
    { label: 'Admin', value: 'admin' },
    { label: 'Viewer', value: 'viewer' },
  ];

  readonly statusOptions = [
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
  ];

  ngOnInit(): void {
    this.store.loadUsers();
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onPageChange(event: PaginatorState): void {
    const page = (event.page ?? 0) + 1;
    this.store.setPage(page);
  }

  async onDeleteUser(user: User): Promise<void> {
    const confirmed = await this.confirmDialog.confirm(
      `Delete ${user.firstName} ${user.lastName}? This cannot be undone.`,
      'Delete User',
    );
    if (confirmed) this.store.deleteUser(user.id);
  }

  private applyFilters(): void {
    const filters: UserFilters = {};
    if (this.searchTerm) filters.search = this.searchTerm;
    if (this.selectedRole) filters.role = this.selectedRole as any;
    if (this.selectedStatus) filters.status = this.selectedStatus as any;
    this.store.setFilters(filters);
  }
}
