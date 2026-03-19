import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  readonly label = input.required<string>();
  readonly value = input<number>(0);
  readonly icon = input.required<string>();
  readonly iconBg = input<string>('#eff6ff');
  readonly iconColor = input<string>('#3b82f6');
  readonly badge = input<string>('');
  readonly badgePositive = input<boolean>(true);
  readonly splitValues = input<{ label: string; value: number }[] | null>(null);

  badgeClass(): string {
    return this.badgePositive() ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600';
  }
}
