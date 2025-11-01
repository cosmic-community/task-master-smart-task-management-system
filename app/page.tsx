import { getAllTasks } from '@/lib/cosmic'
import TaskList from '@/components/TaskList'
import TaskStats from '@/components/TaskStats'
import { CheckCircle, Clock, AlertCircle } from 'lucide-react'

export const revalidate = 0;

export default async function HomePage() {
  const tasks = await getAllTasks();
  
  const completedCount = tasks.filter(task => task.metadata.completed).length;
  const activeCount = tasks.filter(task => !task.metadata.completed).length;
  const overdueCount = tasks.filter(task => {
    const dueDate = new Date(task.metadata.due_date);
    const today = new Date();
    return !task.metadata.completed && dueDate < today && !isToday(dueDate);
  }).length;
  
  function isToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }
  
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Dashboard</h1>
          <p className="text-gray-600">Manage your tasks efficiently with smart organization</p>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <TaskStats
            title="Active Tasks"
            count={activeCount}
            icon={<Clock className="w-6 h-6" />}
            color="blue"
          />
          <TaskStats
            title="Completed Tasks"
            count={completedCount}
            icon={<CheckCircle className="w-6 h-6" />}
            color="green"
          />
          <TaskStats
            title="Overdue Tasks"
            count={overdueCount}
            icon={<AlertCircle className="w-6 h-6" />}
            color="red"
          />
        </div>
        
        {/* Task List */}
        <TaskList initialTasks={tasks} />
      </div>
    </div>
  )
}