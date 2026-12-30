import { Link } from 'react-router'
import { LuArrowRight, LuBell, LuMenu } from 'react-icons/lu'

const DashHeader = ({ onOpenSidebar }) => {
  return (
    <header className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div className="flex items-start gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenSidebar}
          className="mt-1 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 md:hidden"
        >
          <LuMenu className="h-5 w-5" />
        </button>
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
            Today · Teacher Overview
          </div>
          <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-[2.75rem]">
            Good morning, <span className="text-orange-600">Teacher.</span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Here&apos;s what&apos;s happening with your classes, schedule, and pending reviews today.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
        >
          <LuBell className="h-4 w-4" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border-2 border-white bg-orange-600" />
        </button>
        <Link
          to="/teacher/classes"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:text-neutral-950"
        >
          My classes
        </Link>
        <Link
          to="/teacher/assignments"
          className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Create Assignment <LuArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </header>
  )
}

export default DashHeader
