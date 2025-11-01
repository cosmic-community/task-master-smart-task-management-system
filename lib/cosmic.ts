import { createBucketClient } from '@cosmicjs/sdk'
import type { Task, CosmicResponse, CreateTaskData, UpdateTaskData, TaskPriority, TaskCategory, hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Helper function for error checking
function hasStatusCode(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all tasks with sorting
export async function getAllTasks(): Promise<Task[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'tasks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    // Manual sorting by due date (newest first)
    return (response.objects as Task[]).sort((a, b) => {
      const dateA = new Date(a.metadata.due_date).getTime();
      const dateB = new Date(b.metadata.due_date).getTime();
      return dateA - dateB; // Ascending order (earliest due date first)
    });
  } catch (error) {
    if (hasStatusCode(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch tasks');
  }
}

// Fetch a single task by ID
export async function getTaskById(id: string): Promise<Task | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        id,
        type: 'tasks'
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    
    const task = response.object as Task;
    
    if (!task || !task.metadata) {
      return null;
    }
    
    return task;
  } catch (error) {
    if (hasStatusCode(error) && error.status === 404) {
      return null;
    }
    throw error;
  }
}

// Create a new task
export async function createTask(data: CreateTaskData): Promise<Task> {
  // Validate required fields
  if (!data.title.trim() || !data.due_date) {
    throw new Error('Title and due date are required');
  }
  
  // Validate priority value
  const validPriorities: TaskPriority[] = ['low', 'medium', 'high', 'urgent'];
  if (!validPriorities.includes(data.priority)) {
    throw new Error('Invalid priority selected');
  }
  
  // Validate category value
  const validCategories: TaskCategory[] = ['work', 'personal', 'shopping', 'health', 'project'];
  if (!validCategories.includes(data.category)) {
    throw new Error('Invalid category selected');
  }
  
  try {
    const response = await cosmic.objects.insertOne({
      type: 'tasks',
      title: data.title,
      metadata: {
        title: data.title,
        description: data.description || '',
        due_date: data.due_date,
        completed: false,
        priority: {
          key: data.priority,
          value: data.priority.charAt(0).toUpperCase() + data.priority.slice(1)
        },
        category: {
          key: data.category,
          value: data.category.charAt(0).toUpperCase() + data.category.slice(1)
        }
      }
    });
    
    return response.object as Task;
  } catch (error) {
    console.error('Error creating task:', error);
    throw new Error('Failed to create task');
  }
}

// Update a task
export async function updateTask(id: string, data: UpdateTaskData): Promise<Task> {
  try {
    const metadata: Record<string, any> = {};
    
    if (data.title !== undefined) {
      metadata.title = data.title;
    }
    
    if (data.description !== undefined) {
      metadata.description = data.description;
    }
    
    if (data.due_date !== undefined) {
      metadata.due_date = data.due_date;
    }
    
    if (data.completed !== undefined) {
      metadata.completed = data.completed;
    }
    
    if (data.priority !== undefined) {
      metadata.priority = {
        key: data.priority,
        value: data.priority.charAt(0).toUpperCase() + data.priority.slice(1)
      };
    }
    
    if (data.category !== undefined) {
      metadata.category = {
        key: data.category,
        value: data.category.charAt(0).toUpperCase() + data.category.slice(1)
      };
    }
    
    const response = await cosmic.objects.updateOne(id, {
      title: data.title,
      metadata
    });
    
    return response.object as Task;
  } catch (error) {
    console.error('Error updating task:', error);
    throw new Error('Failed to update task');
  }
}

// Delete a task
export async function deleteTask(id: string): Promise<void> {
  try {
    await cosmic.objects.deleteOne(id);
  } catch (error) {
    console.error('Error deleting task:', error);
    throw new Error('Failed to delete task');
  }
}

// Toggle task completion status
export async function toggleTaskCompletion(id: string, completed: boolean): Promise<Task> {
  try {
    const response = await cosmic.objects.updateOne(id, {
      metadata: {
        completed
      }
    });
    
    return response.object as Task;
  } catch (error) {
    console.error('Error toggling task completion:', error);
    throw new Error('Failed to update task status');
  }
}