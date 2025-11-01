'use client'

import { useState } from 'react'
import type { Task } from '@/types'
import { PRIORITY_CONFIG, CATEGORY_CONFIG } from '@/types'
import { formatDate, getDateUrgency, getUrgencyColor, getUrgencyBadge } from '@/lib/utils'
import { Check, Clock, Trash2, Edit } from 'lucide-react'
import Link from 'next/link'

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isToggling, setIsToggling] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const urgency = getDateUrgency(task.metadata.due_date);
  const urgencyColor = getUrgencyColor(urgency);
  const urgencyBadge = getUrgencyBadge(urgency);
  
  const priority = task.metadata.priority;
  const category = task.metadata.category;
  
  const handleToggleComplete = async () => {
    setIsToggling(true);
    
    try {
      const response = await fetch(`/api/tasks/${task.id}/toggle`, {
        method: 'PATCH',
      });
      
      if (!response.ok) {
        throw new Error('Failed to update task');
      }
      
      const { task: updatedTask } = await response.json();
      onUpdate(updatedTask);
    } catch (error) {
      console.error('Error toggling task:', error);
      alert('Failed to update task. Please try again.');
    } finally {
      setIsToggling(false);
    }
  };
  
  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this task?')) {
      return;
    }
    
    setIsDeleting(true);
    
    try {
      const response = await fetch(`/api/tasks/${task.id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
      
      onDelete(task.id);
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };
  
  return (
    <div className={`card ${task.metadata.completed ? 'opacity-60' : ''}`}>
      <div className="flex items-start gap-4">
        <button
          onClick={handleToggleComplete}
          disabled={isToggling}
          className={`flex-shrink-0 w-6 h-6 rounded border-2 ${
            task.metadata.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-primary'
          } flex items-center justify-center transition-colors`}
        >
          {task.metadata.completed && <Check className="w-4 h-4 text-white" />}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className={`text-lg font-semibold ${
              task.metadata.completed ? 'line-through text-gray-500' : 'text-gray-900'
            }`}>
              {task.metadata.title}
            </h3>
            
            <div className="flex items-center gap-2">
              <Link
                href={`/tasks/${task.id}/edit`}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Edit className="w-4 h-4 text-gray-600" />
              </Link>
              
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
          
          {task.metadata.description && (
            <p className="text-gray-600 mb-3">{task.metadata.description}</p>
          )}
          
          <div className="flex flex-wrap items-center gap-2">
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${urgencyBadge}`}>
              <Clock className="w-4 h-4" />
              <span>{formatDate(task.metadata.due_date)}</span>
            </div>
            
            {priority && (
              <span className={`px-3 py-1 rounded-full text-sm ${priority.key === 'urgent' ? 'bg-urgent text-urgent-foreground' : priority.key === 'high' ? 'bg-high text-high-foreground' : priority.key === 'medium' ? 'bg-medium text-medium-foreground' : 'bg-low text-low-foreground'}`}>
                {priority.value}
              </span>
            )}
            
            {category && (
              <span className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                {CATEGORY_CONFIG[category.key]?.icon} {category.value}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}