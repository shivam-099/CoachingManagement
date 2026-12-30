import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import StuHeader from '../components/StuHeader'
import StuStats from '../components/StuStats'
import Footer from '../components/Footer'
import StuAllStudents from '../components/StuAllStudents'

const Student = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    return (
        <div className="flex min-h-screen flex-col bg-white text-neutral-900 md:flex-row">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col">
                <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:space-y-10 lg:px-8 lg:py-12">
                    <StuHeader onOpenSidebar={() => setSidebarOpen(true)} />
                    <StuStats />
                    <StuAllStudents />
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default Student
