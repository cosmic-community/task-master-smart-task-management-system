// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Priority and Category type literals matching content model exactly
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskCategory = 'work' | 'personal' | 'shopping' | 'health' | 'project';

// Priority and Category select-dropdown values
export interface PriorityOption {
  key: TaskPriority;
  value: string;
}

export interface CategoryOption {
  key: TaskCategory;
  value: string;
}

// Task object type with properly typed metadata
export interface Task extends CosmicObject {
  type: 'tasks';
  metadata: {
    title: string;
    description?: string;
    due_date: string;
    completed: boolean;
    priority?: PriorityOption;
    category?: CategoryOption;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip?: number;
}

// Form data types for creating/updating tasks
export interface CreateTaskData {
  title: string;
  description: string;
  due_date: string;
  priority: TaskPriority;
  category: TaskCategory;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  due_date?: string;
  completed?: boolean;
  priority?: TaskPriority;
  category?: TaskCategory;
}

// Filter types
export type FilterStatus = 'all' | 'active' | 'completed';

export interface TaskFilters {
  status: FilterStatus;
  priority?: TaskPriority;
  category?: TaskCategory;
}

// Type guard for Task objects
export function isTask(obj: CosmicObject): obj is Task {
  return obj.type === 'tasks';
}

// Helper function for type-safe error checking
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Priority display configuration
export const PRIORITY_CONFIG: Record<TaskPriority, { label: string; color: string; bgColor: string }> = {
  urgent: { label: 'Urgent', color: 'text-urgent-foreground', bgColor: 'bg-urgent' },
  high: { label: 'High', color: 'text-high-foreground', bgColor: 'bg-high' },
  medium: { label: 'Medium', color: 'text-medium-foreground', bgColor: 'bg-medium' },
  low: { label: 'Low', color: 'text-low-foreground', bgColor: 'bg-low' },
};

// Category display configuration
export const CATEGORY_CONFIG: Record<TaskCategory, { label: string; icon: string }> = {
  work: { label: 'Work', icon: '💼' },
  personal: { label: 'Personal', icon: '👤' },
  shopping: { label: 'Shopping', icon: '🛒' },
  health: { label: 'Health', icon: '❤️' },
  project: { label: 'Project', icon: '📁' },
};