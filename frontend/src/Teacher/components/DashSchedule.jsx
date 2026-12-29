import { LuArrowRight } from 'react-icons/lu'
import { TodaySchedule } from '../data/TodaySchedule'

const DashSchedule = () => {
  return (
    <section className="flex h-[500px] min-h-0 flex-col space-y-5">
      <div className="flex shrink-0 flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
            Schedule
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Today&apos;s classes.
          </h2>
        </div>
        <button
          type="button"
          className="group inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-neutral-950 transition-colors hover:text-orange-600"
        >
          Full schedule
          <LuArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="min-h-0 flex-1 overflow-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-neutral-50/95 backdrop-blur-sm">
              <tr className="border-b border-neutral-200 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 pl-5 pr-3">Time</th>
                <th className="px-3 py-3.5">Class &amp; Session</th>
                <th className="hidden px-3 py-3.5 sm:table-cell">Status</th>
                <th className="py-3.5 pl-3 pr-5 text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {TodaySchedule.map(
                ({
                  id,
                  time,
                  title,
                  details,
                  status,
                  statusColor,
                  accentColor,
                  highlight,
                  icon: Icon,
                  iconColor,
                }) => (
                  <tr
                    key={id}
                    className={`transition-colors ${highlight ? 'bg-neutral-50' : 'bg-white hover:bg-neutral-50/60'
                      }`}
                  >
                    <td
                      className={`whitespace-nowrap border-l-2 py-4 pl-5 pr-3 text-xs font-semibold text-neutral-700 ${accentColor || 'border-l-transparent'
                        }`}
                    >
                      {time}
                    </td>
                    <td className="px-3 py-4">
                      <div className="text-sm font-semibold text-neutral-950">{title}</div>
                      <div className="mt-0.5 text-xs text-neutral-500">{details}</div>
                      {status && (
                        <span
                          className={`mt-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:hidden ${statusColor}`}
                        >
                          {status}
                        </span>
                      )}
                    </td>
                    <td className="hidden whitespace-nowrap px-3 py-4 sm:table-cell">
                      {status ? (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusColor}`}
                        >
                          {status}
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-500">
                          Scheduled
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap py-4 pl-3 pr-5 text-right">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200/80 bg-white">
                        <Icon className={`h-4 w-4 ${iconColor}`} />
                      </span>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default DashSchedule
