'use client'

import type { FilterStatus, TaskPriority, TaskCategory } from '@/types'
import { PRIORITY_CONFIG, CATEGORY_CONFIG } from '@/types'

interface TaskFilterProps {
  filterStatus: FilterStatus;
  filterPriority?: TaskPriority;
  filterCategory?: TaskCategory;
  onStatusChange: (status: FilterStatus) => void;
  onPriorityChange: (priority?: TaskPriority) => void;
  onCategoryChange: (category?: TaskCategory) => void;
}

export default function TaskFilter({
  filterStatus,
  filterPriority,
  filterCategory,
  onStatusChange,
  onPriorityChange,
  onCategoryChange,
}: TaskFilterProps) {
  return (
    <div className="card mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Tasks</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={filterStatus}
            onChange={(e) => onStatusChange(e.target.value as FilterStatus)}
            className="select"
          >
            <option value="all">All Tasks</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        
        {/* Priority Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority
          </label>
          <select
            value={filterPriority || ''}
            onChange={(e) => onPriorityChange(e.target.value ? e.target.value as TaskPriority : undefined)}
            className="select"
          >
            <option value="">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={filterCategory || ''}
            onChange={(e) => onCategoryChange(e.target.value ? e.target.value as TaskCategory : undefined)}
            className="select"
          >
            <option value="">All Categories</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="shopping">Shopping</option>
            <option value="health">Health</option>
            <option value="project">Project</option>
          </select>
        </div>
      </div>
    </div>
  )
}