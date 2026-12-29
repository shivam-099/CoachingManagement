import {
  LuArrowUpRight,
  LuBell,
  LuBookOpen,
  LuCalendarDays,
  LuCheck,
  LuChevronRight,
  LuClock,
  LuClipboardCheck,
  LuFileText,
  LuMenu,
  LuUsers,
} from 'react-icons/lu'
import DashHeader from './DashHeader'
import DashStat from './DashStat'
import DashSchedule from './DashSchedule'
import DashAttention from './DashAttention'

const Dashboard = ({ onOpenSidebar }) => {
  return (
    <main className="min-h-screen w-full min-w-0 flex-1 bg-[#f7f7f5] px-4 py-5 text-neutral-900 sm:px-6 sm:py-7 lg:px-10 lg:py-9">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-8">
        <DashHeader bar={onOpenSidebar}/>
        <DashStat/>
        <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <DashSchedule/>
        <DashAttention/>
        </section>
      </div>
    </main>
  )
}

export default Dashboard