import { ChangeDetectionStrategy, Component, inject, input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserStore } from '../store/user.store';
import { UserFormComponent } from '../components/user-form/user-form.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { UpdateUserDto } from '../models/user.model';

// PrimeNG
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-user-detail-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [UserStore],
  imports: [UserFormComponent, PageHeaderComponent, SkeletonModule, MessageModule],
  template: `
    <app-page-header title="Edit User" subtitle="Update user details" />

    <div class="bg-white rounded-xl shadow-sm p-6 max-w-2xl">
      @if (store.loading()) {
        <div class="flex flex-col gap-4">
          @for (i of skeletonRows; track i) {
            <p-skeleton height="2.5rem" borderRadius="8px" />
          }
        </div>
      } @else if (store.error()) {
        <p-message severity="error" [text]="store.error()!" styleClass="w-full" />
      } @else {
        <app-user-form
          [user]="store.selectedUser()"
          [saving]="store.saving()"
          [errorMessage]="store.error() ?? ''"
          (formSubmit)="onSubmit($event)"
          (cancelled)="onCancel()"
        />
      }
    </div>
  `,
})
export class UserDetailPage implements OnInit {
  // Angular 20 wires route :id param directly via input binding
  readonly id = input.required<string>();

  readonly store = inject(UserStore);
  private readonly router = inject(Router);

  readonly skeletonRows = new Array(5).fill(0);

  ngOnInit(): void {
    this.store.loadUserById(this.id());
  }

  onSubmit(dto: UpdateUserDto): void {
    this.store.updateUser(this.id(), dto);
  }

  onCancel(): void {
    this.router.navigate(['/users']);
  }
}
