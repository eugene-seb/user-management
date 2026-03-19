import { inject, Injectable, signal, computed } from '@angular/core';
import { UserService } from '../../users/services/user.service';
import { DashboardStats, GrowthDataPoint } from '../models/dashboard.model';
import { User } from '../../users/models/user.model';

// Static growth data — simulates monthly signups
const GROWTH_DATA: GrowthDataPoint[] = [
  { month: 'JAN', count: 80 },
  { month: 'FEB', count: 105 },
  { month: 'MAR', count: 140 },
  { month: 'APR', count: 190 },
  { month: 'MAY', count: 260 },
  { month: 'JUN', count: 320 },
];

interface DashboardState {
  stats: DashboardStats | null;
  growth: GrowthDataPoint[];
  loading: boolean;
  error: string | null;
}

const INITIAL_STATE: DashboardState = {
  stats: null,
  growth: GROWTH_DATA,
  loading: false,
  error: null,
};

@Injectable()
export class DashboardStore {
  private readonly userService = inject(UserService);

  private readonly _state = signal<DashboardState>(INITIAL_STATE);

  // --- selectors ---
  readonly stats = computed(() => this._state().stats);
  readonly growth = computed(() => this._state().growth);
  readonly loading = computed(() => this._state().loading);
  readonly error = computed(() => this._state().error);

  // --- actions ---
  loadStats(): void {
    this._patch({ loading: true, error: null });

    // Load all users (large perPage to get full dataset)
    this.userService.getUsers(1, 100).subscribe({
      next: (result) => {
        const users = result.data;
        this._patch({
          loading: false,
          stats: this.computeStats(users),
        });
      },
      error: (err) => this._patch({ loading: false, error: err.message }),
    });
  }

  private computeStats(users: User[]): DashboardStats {
    return {
      totalUsers: users.length,
      activeUsers: users.filter((u) => u.status === 'active').length,
      inactiveUsers: users.filter((u) => u.status === 'inactive').length,
      adminCount: users.filter((u) => u.role === 'admin').length,
      viewerCount: users.filter((u) => u.role === 'viewer').length,
    };
  }

  private _patch(partial: Partial<DashboardState>): void {
    this._state.update((s) => ({ ...s, ...partial }));
  }
}
