'use client'

import { useState } from 'react'
import type { Task, FilterStatus, TaskPriority, TaskCategory } from '@/types'
import TaskCard from '@/components/TaskCard'
import TaskFilter from '@/components/TaskFilter'

interface TaskListProps {
  initialTasks: Task[];
}

export default function TaskList({ initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterPriority, setFilterPriority] = useState<TaskPriority | undefined>(undefined);
  const [filterCategory, setFilterCategory] = useState<TaskCategory | undefined>(undefined);
  
  // Filter tasks based on current filters
  const filteredTasks = tasks.filter(task => {
    // Status filter
    if (filterStatus === 'active' && task.metadata.completed) return false;
    if (filterStatus === 'completed' && !task.metadata.completed) return false;
    
    // Priority filter
    if (filterPriority && task.metadata.priority?.key !== filterPriority) return false;
    
    // Category filter
    if (filterCategory && task.metadata.category?.key !== filterCategory) return false;
    
    return true;
  });
  
  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
  };
  
  const handleTaskDelete = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };
  
  if (!tasks || tasks.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-600">No tasks yet. Create your first task to get started!</p>
      </div>
    );
  }
  
  return (
    <div>
      <TaskFilter
        filterStatus={filterStatus}
        filterPriority={filterPriority}
        filterCategory={filterCategory}
        onStatusChange={setFilterStatus}
        onPriorityChange={setFilterPriority}
        onCategoryChange={setFilterCategory}
      />
      
      {filteredTasks.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-600">No tasks match your current filters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={handleTaskUpdate}
              onDelete={handleTaskDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}