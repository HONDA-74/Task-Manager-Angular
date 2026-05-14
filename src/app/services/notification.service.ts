import { Injectable, signal } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { Notification, NotificationType } from '../types';

const AUTO_DISMISS_MS = 3000;

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notifications = signal<Notification[]>([]);

  showSuccess(message: string): void {
    this.show(message, 'success');
  }

  showError(message: string): void {
    this.show(message, 'error');
  }

  showInfo(message: string): void {
    this.show(message, 'info');
  }

  showWarning(message: string): void {
    this.show(message, 'warning');
  }

  remove(id: string): void {
    this.notifications.update(ns => ns.filter(n => n.id !== id));
  }

  private show(message: string, type: NotificationType): void {
    const id = uuidv4();
    const notification: Notification = { id, message, type };

    this.notifications.update(ns => [...ns, notification]);

    setTimeout(() => this.remove(id), AUTO_DISMISS_MS);
  }
}
