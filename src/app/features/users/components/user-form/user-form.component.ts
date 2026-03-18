import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnInit,
  output
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { User, CreateUserDto, UserRole, UserStatus } from '../../models/user.model';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-user-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    MessageModule
  ],
  templateUrl: './user-form.component.html'
})
export class UserFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  // inputs
  readonly user      = input<User | null>(null);
  readonly saving    = input<boolean>(false);
  readonly errorMessage = input<string>('');

  // outputs
  readonly formSubmit = output<CreateUserDto>();
  readonly cancelled  = output<void>();

  readonly roleOptions: { label: string; value: UserRole }[] = [
    { label: 'Admin',  value: 'admin'  },
    { label: 'Viewer', value: 'viewer' }
  ];

  readonly statusOptions: { label: string; value: UserStatus }[] = [
    { label: 'Active',   value: 'active'   },
    { label: 'Inactive', value: 'inactive' }
  ];

  form!: FormGroup;

  ngOnInit(): void {
    const u = this.user();
    this.form = this.fb.group({
      firstName: [u?.firstName ?? '', Validators.required],
      lastName:  [u?.lastName  ?? '', Validators.required],
      email:     [u?.email     ?? '', [Validators.required, Validators.email]],
      role:      [u?.role      ?? null, Validators.required],
      status:    [u?.status    ?? null, Validators.required]
    });
  }

  submitLabel(): string {
    return this.user() ? 'Save Changes' : 'Create User';
  }

  isInvalid(field: string): boolean {
    const c = this.form.get(field);
    return !!(c?.invalid && c?.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.formSubmit.emit(this.form.value as CreateUserDto);
  }
}