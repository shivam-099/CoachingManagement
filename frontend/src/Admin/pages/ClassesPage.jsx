import React from 'react'
import Classes from '../components/Classes'
import Sidebar from '../components/Sidebar'

const ClassesPage = () => {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <Classes />
    </div>
  )
}

export default ClassesPage