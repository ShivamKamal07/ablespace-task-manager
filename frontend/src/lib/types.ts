export type Theme = 'light' | 'dark';
export type ColorMode = 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';

export type TaskStatus = 'todo' | 'doing' | 'completed' | 'on_hold';
export type TaskPriority = 'no_priority' | 'low' | 'medium' | 'high' | 'urgent';

export interface UserSummary {
  _id: string;
  fullName: string;
  username?: string;
  avatarUrl?: string;
}

export interface CurrentUser extends UserSummary {
  email?: string;
  title?: string;
  theme: Theme;
  colorMode: ColorMode;
}

export interface Subtask {
  _id: string;
  title: string;
  priority: TaskPriority;
  members: UserSummary[];
  dueDate?: string;
  completed: boolean;
}

export interface TaskComment {
  _id: string;
  author: UserSummary;
  body: string;
  createdAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  labels: string[];
  members: UserSummary[];
  reporter: UserSummary;
  project: string | null;
  startDate?: string;
  dueDate?: string;
  subtasks: Subtask[];
  comments: TaskComment[];
  resources: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  priority: TaskPriority;
  lead: UserSummary;
  dueDate?: string;
  createdAt: string;
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  doing: 'Doing',
  completed: 'Completed',
  on_hold: 'On Hold',
};

export const STATUS_ORDER: TaskStatus[] = ['todo', 'doing', 'completed', 'on_hold'];

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  no_priority: 'No Priority',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export const PRIORITY_ORDER: TaskPriority[] = [
  'no_priority',
  'low',
  'medium',
  'high',
  'urgent',
];
