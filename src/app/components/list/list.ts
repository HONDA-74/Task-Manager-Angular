import { Component, inject } from '@angular/core';
import { Task, TabId } from '../../types';
import { Card } from '../card/card';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth';
import { NotificationService } from '../../services/notification.service';
import { AllTasks } from '../tabs/all-tasks/all-tasks';
import { PendingTasks } from '../tabs/pending-tasks/pending-tasks';
import { CompletedTasks } from '../tabs/completed-tasks/completed-tasks';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [ AllTasks, PendingTasks, CompletedTasks],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  taskService = inject(TaskService);
  private auth = inject(AuthService);
  private notify = inject(NotificationService);

  filteredTasks = this.taskService.filteredTasks;
  activeTab = this.taskService.activeFilter;
  allCount = this.taskService.allCount;
  pendingCount = this.taskService.pendingCount;
  completedCount = this.taskService.completedCount;
  isLoading = this.taskService.isLoading;

  tabs: { id: TabId; label: string }[] = [
    { id: 'all', label: 'All Tasks' },
    { id: 'pending', label: 'Pending' },
    { id: 'completed', label: 'Completed' },
  ];

  ngOnInit(): void {
    const userId = this.auth.currentUser()?.id;
    if (!userId) return;

    this.taskService.loadTasks(userId).subscribe({
      next: (tasks) => this.taskService.setTasks(tasks),
      error: () => this.notify.showError('Failed to load tasks from server.'),
    });
  }

  selectTab(id: TabId): void {
    this.taskService.setFilter(id);
  }

  onToggle(id: string): void {
    const task = this.taskService.tasks().find((t) => t.id === id);
    if (!task) return;

    this.taskService.toggleTask(id, !task.completed).subscribe({
      next: () => {
        this.taskService.toggleInStore(id);
        this.notify.showInfo(
          task.completed ? 'Task marked as pending.' : 'Task marked as completed! ✓',
        );
      },
      error: () => this.notify.showError('Failed to update task status.'),
    });
  }

  onDelete(id: string): void {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.taskService.removeFromStore(id);
        this.notify.showSuccess('Task deleted.');
      },
      error: () => this.notify.showError('Failed to delete task.'),
    });
  }

  onUpdate(updated: Task): void {
    this.taskService.updateTask(updated).subscribe({
      next: (task) => {
        this.taskService.updateInStore(task);
        this.notify.showSuccess('Task updated successfully.');
      },
      error: () => this.notify.showError('Failed to update task.'),
    });
  }
}
