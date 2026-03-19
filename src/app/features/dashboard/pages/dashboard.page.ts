import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardStore } from '../store/dashboard.store';
import { StatCardComponent } from '../components/stat-card/stat-card.component';
import { GrowthChartComponent } from '../components/growth-chart/growth-chart.component';
import { RoleChartComponent } from '../components/role-chart/role-chart.component';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [DashboardStore],
  imports: [
    RouterLink,
    StatCardComponent,
    GrowthChartComponent,
    RoleChartComponent,
    ButtonModule,
    SkeletonModule
  ],
  templateUrl: './dashboard.page.html'
})
export class DashboardPage implements OnInit {
  readonly store = inject(DashboardStore);
  readonly skeletons = new Array(4).fill(0);

  ngOnInit(): void {
    this.store.loadStats();
  }
}