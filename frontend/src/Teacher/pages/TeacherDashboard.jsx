import { useState } from 'react'
import Dashboard from '../components/Dashboard'
import Sidebar from '../components/Sidebar'

const TeacherDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 md:flex-row">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Dashboard onOpenSidebar={() => setSidebarOpen(true)} />
    </div>
  )
}

export default TeacherDashboard
