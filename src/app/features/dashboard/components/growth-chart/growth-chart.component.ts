import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { GrowthDataPoint } from '../../models/dashboard.model';

@Component({
  selector: 'app-growth-chart',
  standalone: true,
  imports: [ChartModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './growth-chart.component.html',
})
export class GrowthChartComponent {
  readonly dataPoints = input.required<GrowthDataPoint[]>();

  readonly chartData = computed(() => ({
    labels: this.dataPoints().map((d) => d.month),
    datasets: [
      {
        label: 'Users',
        data: this.dataPoints().map((d) => d.count),
        fill: true,
        tension: 0.4,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.08)',
        pointBackgroundColor: '#3b82f6',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  }));

  readonly chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: any) => ` ${ctx.parsed.y} users`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#9ca3af', font: { size: 12 } },
      },
      y: {
        grid: { color: '#f3f4f6' },
        ticks: { color: '#9ca3af', font: { size: 12 } },
        beginAtZero: true,
      },
    },
  };
}
