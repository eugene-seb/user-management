import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [ConfirmDialogModule, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-confirmDialog>
      <ng-template #message let-message>
        <div class="flex flex-col items-center gap-4 p-4">
          <i class="pi pi-exclamation-triangle text-4xl text-orange-400"></i>
          <p class="text-center text-gray-700">{{ message.message }}</p>
        </div>
      </ng-template>
    </p-confirmDialog>
  `,
  providers: [ConfirmationService],
})
export class ConfirmDialogComponent {
  readonly confirmationService = inject(ConfirmationService);

  confirm(message: string, header: string = 'Confirm'): Promise<boolean> {
    return new Promise((resolve) => {
      this.confirmationService.confirm({
        message,
        header,
        accept: () => resolve(true),
        reject: () => resolve(false),
      });
    });
  }
}
