import {
  Component,
  Input,
  Output,
  EventEmitter,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../types';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() task!: Task;

  @Output() deleteTask = new EventEmitter<string>();
  @Output() toggleDone = new EventEmitter<string>();
  @Output() updateTask = new EventEmitter<Task>();

  readonly isEditing = signal(false);
  readonly editTitle = signal('');
  readonly editDescription = signal('');
  readonly editPriority = signal('');
  readonly editDate = signal('');
  readonly editCategory = signal('');
  readonly editTag = signal('');

  get priorityClass(): string {
    return `priority-${this.task.priority}`;
  }

  get tags(): string[] {
    return this.task.tag
      ? this.task.tag.split(',').map(t => t.trim()).filter(Boolean)
      : [];
  }

  startEdit(): void {
    this.editTitle.set(this.task.title);
    this.editDescription.set(this.task.description);
    this.editPriority.set(this.task.priority);
    this.editDate.set(this.task.date);
    this.editCategory.set(this.task.category);
    this.editTag.set(this.task.tag);
    this.isEditing.set(true);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
  }

  saveEdit(): void {
    const updated: Task = {
      ...this.task,
      title: this.editTitle().trim() || this.task.title,
      description: this.editDescription().trim() || this.task.description,
      priority: (this.editPriority() || this.task.priority) as Task['priority'],
      date: this.editDate() || this.task.date,
      category: this.editCategory() || this.task.category,
      tag: this.editTag(),
    };
    this.updateTask.emit(updated);
    this.isEditing.set(false);
  }
}
