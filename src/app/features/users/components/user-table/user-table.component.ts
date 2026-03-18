import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HasRoleDirective } from '../../../../shared/directives/has-role.directive';
import { User } from '../../models/user.model';
import { UserStatusBadgeComponent } from '../user-status-badge/user-status-badge.component';

// PrimeNG
import { TitleCasePipe } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-user-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    TableModule,
    ButtonModule,
    TagModule,
    SkeletonModule,
    TooltipModule,
    UserStatusBadgeComponent,
    HasRoleDirective,
    TitleCasePipe,
  ],
  templateUrl: './user-table.component.html',
})
export class UserTableComponent {
  readonly users = input.required<User[]>();
  readonly loading = input<boolean>(false);
  readonly deleteClicked = output<User>();

  readonly skeletonRows = new Array(5).fill(0);
}
