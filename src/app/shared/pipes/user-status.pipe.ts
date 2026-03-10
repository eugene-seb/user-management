import { Pipe, PipeTransform } from '@angular/core';

type Status = 'active' | 'inactive';

interface StatusDisplay {
  label: string;
  severity: 'success' | 'danger' | 'warn' | 'info';
}

@Pipe({
  name: 'userStatus',
  standalone: true,
})
export class UserStatusPipe implements PipeTransform {
  transform(status: Status): StatusDisplay {
    switch (status) {
     case 'active':
        return { label: 'Active', severity: 'success' };
      case 'inactive':
        return { label: 'Inactive', severity: 'danger' };
      default:
        return { label: status, severity: 'warn' };
    }
  }
}
