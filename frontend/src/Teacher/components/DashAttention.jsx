import { LuArrowRight, LuChevronRight } from 'react-icons/lu'
import { YourAttention } from '../data/YourAttention'

const DashAttention = () => {
  return (
    <aside className="flex h-[500px] min-h-0 flex-col rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7">
      <div className="flex shrink-0 items-center gap-3.5 border-b border-neutral-100 pb-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-950 font-display text-sm font-bold text-white">
          {YourAttention.length}
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-lg font-bold tracking-tight text-neutral-950">
            Needs your attention
          </h2>
          <p className="mt-0.5 text-xs text-neutral-500">Action items to review today</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 divide-y divide-neutral-100 overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {YourAttention.map(({ id, title, description, icon: Icon, iconStyle }) => (
          <div
            key={id}
            className="group flex cursor-pointer items-start gap-3 py-4 transition-colors first:pt-5 last:pb-5"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-neutral-950 transition-colors group-hover:text-orange-600">
                {title}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-neutral-500">{description}</p>
            </div>
            <LuChevronRight className="mt-1.5 h-4 w-4 shrink-0 text-neutral-400 transition-all group-hover:translate-x-0.5 group-hover:text-orange-600" />
          </div>
        ))}
      </div>

      <div className="shrink-0 border-t border-neutral-100 pt-5">
        <button
          type="button"
          className="group inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-xs font-medium text-neutral-900 transition-colors hover:border-neutral-400 hover:text-neutral-950"
        >
          View all updates
          <LuArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </aside>
  )
}

export default DashAttention
