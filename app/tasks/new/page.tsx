import TaskForm from '@/components/TaskForm'

export default function NewTaskPage() {
  return (
    <div className="p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Create New Task</h1>
          <p className="text-gray-600">Add a new task to your list</p>
        </div>
        
        <TaskForm />
      </div>
    </div>
  )
}