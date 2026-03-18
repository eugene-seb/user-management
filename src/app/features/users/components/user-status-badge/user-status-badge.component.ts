import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { UserStatus } from '../../models/user.model';

@Component({
  selector: 'app-user-status-badge',
  standalone: true,
  imports: [TagModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-tag
      [value]="label()"
      [severity]="severity()"
    />
  `
})
export class UserStatusBadgeComponent {
  readonly status = input.required<UserStatus>();

  label() {
    return this.status() === 'active' ? 'Active' : 'Inactive';
  }

  severity(): 'success' | 'danger' {
    return this.status() === 'active' ? 'success' : 'danger';
  }
}