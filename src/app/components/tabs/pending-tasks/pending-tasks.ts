import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
} from '@angular/core';
import { Card } from '../../card/card';
import { Task, NotificationType } from '../../../types';
import { inject } from '@angular/core';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-pending-tasks',
  imports: [Card],
  templateUrl: './pending-tasks.html',
  styleUrl: './pending-tasks.css',
})
export class PendingTasks implements OnDestroy {
  @Input() tasks: Task[] = [];
  notify = inject(NotificationService);

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();


  get filtered(): Task[] {
    return this.tasks.filter((t) => !t.completed);
  }

  ngOnDestroy(): void {
    this.notify.showInfo('You left the Pending tab');
  }
}
