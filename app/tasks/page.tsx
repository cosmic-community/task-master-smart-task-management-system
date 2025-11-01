import { getAllTasks } from '@/lib/cosmic'
import TaskList from '@/components/TaskList'

export const revalidate = 0;

export default async function TasksPage() {
  const tasks = await getAllTasks();
  
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">All Tasks</h1>
          <p className="text-gray-600">View and manage all your tasks in one place</p>
        </div>
        
        <TaskList initialTasks={tasks} />
      </div>
    </div>
  )
}