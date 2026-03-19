import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input
} from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { DashboardStats } from '../../models/dashboard.model';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-role-chart',
  standalone: true,
  imports: [ChartModule, DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './role-chart.component.html'
})
export class RoleChartComponent {
  readonly stats = input.required<DashboardStats | null>();

  readonly chartData = computed(() => ({
    labels: ['Admins', 'Viewers'],
    datasets: [
      {
        data: [
          this.stats()?.adminCount  ?? 0,
          this.stats()?.viewerCount ?? 0
        ],
        backgroundColor: ['#3b82f6', '#10b981'],
        hoverBackgroundColor: ['#2563eb', '#059669'],
        borderWidth: 0,
        cutout: '78%'
      }
    ]
  }));

  readonly chartOptions = {
    responsive: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: any) => ` ${ctx.label}: ${ctx.parsed}`
        }
      }
    }
  };
}