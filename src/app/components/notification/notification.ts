import { Component, inject } from '@angular/core';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class NotificationComponent {
  readonly notify = inject(NotificationService);

  dismiss(id: string): void {
    this.notify.remove(id);
  }

  iconFor(type: string): string {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✗';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return '';
    }
  }

  toastClass(type: string): string {
    return `toast-${type}`;
  }
}
