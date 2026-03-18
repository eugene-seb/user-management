import { inject, Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { UserService } from '../services/user.service';
import { User, CreateUserDto, UpdateUserDto, UserFilters } from '../models/user.model';
import { PagedResult } from '../../../shared/types/pagination.types';

export interface UserStoreState {
  result: PagedResult<User>;
  selectedUser: User | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  page: number;
  perPage: number;
  filters: UserFilters;
}

const INITIAL_STATE: UserStoreState = {
  result: { data: [], total: 0, page: 1, perPage: 5 },
  selectedUser: null,
  loading: false,
  saving: false,
  error: null,
  page: 1,
  perPage: 5,
  filters: {},
};

@Injectable()
export class UserStore {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  private readonly toast = inject(MessageService);

  // --- state ---
  private readonly _state = signal<UserStoreState>(INITIAL_STATE);

  // --- selectors ---
  readonly users = computed(() => this._state().result.data);
  readonly total = computed(() => this._state().result.total);
  readonly page = computed(() => this._state().page);
  readonly perPage = computed(() => this._state().perPage);
  readonly loading = computed(() => this._state().loading);
  readonly saving = computed(() => this._state().saving);
  readonly error = computed(() => this._state().error);
  readonly selectedUser = computed(() => this._state().selectedUser);
  readonly filters = computed(() => this._state().filters);
  readonly totalPages = computed(() =>
    Math.ceil(this._state().result.total / this._state().perPage),
  );

  // --- actions ---
  loadUsers(): void {
    const { page, perPage, filters } = this._state();
    this._patch({ loading: true, error: null });

    this.userService.getUsers(page, perPage, filters).subscribe({
      next: (result) => this._patch({ result, loading: false }),
      error: (err) => {
        this._patch({ loading: false, error: err.message });
        this._toastError('Failed to load users');
      },
    });
  }

  loadUserById(id: string): void {
    this._patch({ loading: true, error: null, selectedUser: null });

    this.userService.getUserById(id).subscribe({
      next: (user) => this._patch({ selectedUser: user, loading: false }),
      error: (err) => {
        this._patch({ loading: false, error: err.message });
        this._toastError('Failed to load user');
      },
    });
  }

  createUser(dto: CreateUserDto): void {
    this._patch({ saving: true, error: null });

    this.userService.createUser(dto).subscribe({
      next: () => {
        this._patch({ saving: false });
        this._toastSuccess('User created successfully');
        this.router.navigate(['/users']);
      },
      error: (err) => {
        this._patch({ saving: false, error: err.message });
        this._toastError('Failed to create user');
      },
    });
  }

  updateUser(id: string, dto: UpdateUserDto): void {
    this._patch({ saving: true, error: null });

    this.userService.updateUser(id, dto).subscribe({
      next: (updated) => {
        this._patch({ saving: false, selectedUser: updated });
        this._toastSuccess('User updated successfully');
        this.router.navigate(['/users']);
      },
      error: (err) => {
        this._patch({ saving: false, error: err.message });
        this._toastError('Failed to update user');
      },
    });
  }

  deleteUser(id: string): void {
    this._patch({ loading: true, error: null });

    this.userService.deleteUser(id).subscribe({
      next: () => {
        this._patch({ loading: false });
        this._toastSuccess('User deleted successfully');
        this.loadUsers();
      },
      error: (err) => {
        this._patch({ loading: false, error: err.message });
        this._toastError('Failed to delete user');
      },
    });
  }

  setPage(page: number): void {
    this._patch({ page });
    this.loadUsers();
  }

  setFilters(filters: UserFilters): void {
    this._patch({ filters, page: 1 });
    this.loadUsers();
  }

  clearSelectedUser(): void {
    this._patch({ selectedUser: null });
  }

  // --- private helpers ---
  private _patch(partial: Partial<UserStoreState>): void {
    this._state.update((s) => ({ ...s, ...partial }));
  }

  private _toastSuccess(message: string): void {
    this.toast.add({
      severity: 'success',
      summary: 'Success',
      detail: message,
      life: 3000,
    });
  }

  private _toastError(message: string): void {
    this.toast.add({
      severity: 'error',
      summary: 'Error',
      detail: message,
      life: 4000,
    });
  }
}
