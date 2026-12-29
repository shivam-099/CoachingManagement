import { LuArrowUpRight } from 'react-icons/lu'
import { TodaySchedule } from '../data/TodaySchedule'

const DashSchedule = () => {
  return (
    <article className="flex h-[388.76px] min-h-0 flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-sm shadow-neutral-900/[0.02] sm:p-6 ">
      <div className="mb-5 flex shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold tracking-tight">Today&apos;s schedule</h2>
          <p className="mt-1 text-xs text-neutral-500">Your classes and sessions for today</p>
        </div>
        <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600">
          Full schedule <LuArrowUpRight size={14} />
        </button>
      </div>

      <div className="min-h-0 flex-1 divide-y divide-neutral-100 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {TodaySchedule.map(({ id, time, title, details, status, statusColor, accentColor, icon: Icon, iconColor }) => (
          <div key={id} className="flex gap-4 py-4 first:pt-1">
            <div className="w-14 shrink-0 pt-1 text-xs font-semibold text-neutral-500">{time}</div>
            <div className={`h-12 w-1 shrink-0 rounded-full ${accentColor}`} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold">{title}</h3>
                {status && (
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${statusColor}`}>
                    {status}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-neutral-500">{details}</p>
            </div>
            <Icon className={`mt-1 shrink-0 ${iconColor}`} size={16} />
          </div>
        ))}
      </div>
    </article>
  )
}

export default DashSchedule
