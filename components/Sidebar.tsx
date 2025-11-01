import Link from 'next/link'
import { LayoutDashboard, ListTodo, Plus } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <ListTodo className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Task Master</h1>
            <p className="text-xs text-gray-400">Smart Task Management</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          <Link 
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          
          <Link 
            href="/tasks"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <ListTodo className="w-5 h-5" />
            <span>All Tasks</span>
          </Link>
          
          <Link 
            href="/tasks/new"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary hover:bg-blue-600 transition-colors mt-4"
          >
            <Plus className="w-5 h-5" />
            <span>New Task</span>
          </Link>
        </nav>
      </div>
    </aside>
  )
}