export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  date: string;
  category: string;
  tag: string;
  completed: boolean;
}

export type TabId = 'all' | 'completed' | 'pending';

export interface TabOption {
  id: TabId;
  label: string;
}

export type AppError = {
  message: string;
  state: boolean;
};

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; 
}
