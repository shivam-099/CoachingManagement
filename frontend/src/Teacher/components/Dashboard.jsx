import DashHeader from './DashHeader'
import DashStat from './DashStat'
import DashSchedule from './DashSchedule'
import DashAttention from './DashAttention'
import Footer from './Footer'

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

      <Footer/>
    </div>
  )
}

export default Dashboard
