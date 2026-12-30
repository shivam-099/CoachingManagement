import { useState } from 'react'
import Myclasses from '../components/Myclasses'
import Sidebar from '../components/Sidebar'

const MyClasses = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 md:flex-row">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Myclasses onOpenSidebar={() => setSidebarOpen(true)} />
    </div>
  )
}

export default MyClasses
