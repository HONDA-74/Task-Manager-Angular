import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task, TabId } from '../types';

const API = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);

  tasks = signal<Task[]>([]);
  activeFilter = signal<TabId>('all');
  isLoading = signal<boolean>(false);

  allCount = computed(() => this.tasks().length);
  pendingCount = computed(() => this.tasks().filter((t) => !t.completed).length);
  completedCount = computed(() => this.tasks().filter((t) => t.completed).length);

  filteredTasks = computed(() => {
    const filter = this.activeFilter();
    const tasks = this.tasks();
    if (filter === 'pending') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  });

  setFilter(tab: TabId): void {
    this.activeFilter.set(tab);
  }

  loadTasks(userId: string) {
    this.isLoading.set(true);
    return this.http.get<Task[]>(`${API}/tasks?userId=${userId}`);
  }

  addTask(task: Omit<Task, 'id'>) {
    return this.http.post<Task>(`${API}/tasks`, task);
  }

  updateTask(task: Task) {
    return this.http.put<Task>(`${API}/tasks/${task.id}`, task);
  }

  deleteTask(id: string) {
    return this.http.delete<void>(`${API}/tasks/${id}`);
  }

  toggleTask(id: string, completed: boolean) {
    return this.http.patch<Task>(`${API}/tasks/${id}`, { completed });
  }

  addToStore(task: Task): void {
    this.tasks.update((ts) => [...ts, task]);
  }

  updateInStore(updated: Task): void {
    this.tasks.update((ts) => ts.map((t) => (t.id === updated.id ? updated : t)));
  }

  removeFromStore(id: string): void {
    this.tasks.update((ts) => ts.filter((t) => t.id !== id));
  }

  toggleInStore(id: string): void {
    this.tasks.update((ts) => ts.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  setTasks(tasks: Task[]): void {
    this.tasks.set(tasks);
    this.isLoading.set(false);
  }
}
