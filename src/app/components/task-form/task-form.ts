import { Component, signal, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  private taskService = inject(TaskService);
  private auth = inject(AuthService);
  private notify = inject(NotificationService);
  private router = inject(Router);

  readonly submitted = signal(false);
  readonly isLoading = signal(false);

  taskForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [Validators.required, Validators.minLength(10)]),
    priority: new FormControl('medium', [Validators.required]),
    date: new FormControl('', [Validators.required]),
    category: new FormControl('work', [Validators.required]),
    tag: new FormControl('', [Validators.required]),
  });

  get f() {
    return this.taskForm.controls;
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.taskForm.invalid) return;

    const userId = this.auth.currentUser()?.id;
    if (!userId) {
      this.notify.showError('You must be logged in to add tasks.');
      return;
    }

    this.isLoading.set(true);

    const newTask = {
      userId,
      title: this.taskForm.value.title!.trim(),
      description: this.taskForm.value.description!.trim(),
      priority: this.taskForm.value.priority as 'low' | 'medium' | 'high',
      date: this.taskForm.value.date!,
      category: this.taskForm.value.category!,
      tag: this.taskForm.value.tag!,
      completed: false,
    };

    this.taskService.addTask(newTask).subscribe({
      next: (task) => {
        this.taskService.addToStore(task);
        this.notify.showSuccess('Task added successfully!');
        this.isLoading.set(false);
        this.submitted.set(false);
        this.taskForm.reset({ priority: 'medium', category: 'work' });
        this.router.navigate(['/list']);
      },
      error: () => {
        this.isLoading.set(false);
        this.notify.showError('Failed to add task. Is JSON Server running?');
      },
    });
  }
}
