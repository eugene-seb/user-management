import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserStore } from '../store/user.store';
import { UserFormComponent } from '../components/user-form/user-form.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { CreateUserDto } from '../models/user.model';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-user-create-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [UserStore],
  imports: [UserFormComponent, PageHeaderComponent, ButtonModule],
  template: `
    <app-page-header title="Create User" subtitle="Add a new user to the organisation" />

    <div class="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6 max-w-2xl">
      <app-user-form
        [saving]="store.saving()"
        [errorMessage]="store.error() ?? ''"
        (formSubmit)="onSubmit($event)"
        (cancelled)="onCancel()"
      />
    </div>
  `,
})
export class UserCreatePage {
  readonly store = inject(UserStore);
  private readonly router = inject(Router);

  onSubmit(dto: CreateUserDto): void {
    this.store.createUser(dto);
  }

  onCancel(): void {
    this.router.navigate(['/users']);
  }
}
