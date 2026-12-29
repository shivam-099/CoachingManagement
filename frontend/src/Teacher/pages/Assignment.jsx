import { useState } from 'react'
import DashCreateAssignment from '../components/DashCreateAssignment'
import Sidebar from '../components/Sidebar'

const Assignment = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 md:flex-row">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <DashCreateAssignment onOpenSidebar={() => setSidebarOpen(true)} />
    </div>
  )
}

export default Assignment
