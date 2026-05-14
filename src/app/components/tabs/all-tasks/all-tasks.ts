import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
} from '@angular/core';
import { Card } from '../../card/card';
import { Task } from '../../../types';
import { inject } from '@angular/core';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-all-tasks',
  imports: [Card],
  templateUrl: './all-tasks.html',
  styleUrl: './all-tasks.css',
})
export class AllTasks implements OnDestroy {
  @Input() tasks: Task[] = [];
  notify = inject(NotificationService);

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();

  ngOnDestroy(): void {
    this.notify.showInfo('You left the All Tasks tab')
  }
}
