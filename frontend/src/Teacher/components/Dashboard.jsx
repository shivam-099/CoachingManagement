import DashHeader from './DashHeader'
import DashStat from './DashStat'
import DashSchedule from './DashSchedule'
import DashAttention from './DashAttention'

const Dashboard = ({ onOpenSidebar }) => {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-white text-neutral-900">
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-8 sm:px-6 lg:space-y-12 lg:px-8 lg:py-12">
        <DashHeader onOpenSidebar={onOpenSidebar} />
        <DashStat />
        <section className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 xl:col-span-8">
            <DashSchedule />
          </div>
          <div className="lg:col-span-5 xl:col-span-4">
            <DashAttention />
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-neutral-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Om Coaching Center. All rights reserved.</p>
          <p>Teacher Portal · Empowering Minds · Shaping Futures</p>
        </div>
      </footer>
    </div>
  )
}

export default Dashboard
