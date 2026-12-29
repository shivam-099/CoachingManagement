import { LuArrowUpRight, LuChevronRight } from 'react-icons/lu'
import { YourAttention } from '../data/YourAttention'


const DashAttention = () => {
    return (
        <div>
            <article className="flex h-[388.76px] min-h-0 flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-sm shadow-neutral-900/[0.02] sm:p-6 ">
                <div className="mb-5 flex shrink-0 items-center justify-between">
                    <div>
                        <h2 className="font-display text-base font-bold tracking-tight">Needs your attention</h2>
                        <p className="mt-1 text-xs text-neutral-500">A few things to take care of</p>
                    </div>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-orange-50 text-xs font-bold text-orange-700">
                        {YourAttention.length}
                    </span>
                </div>

                <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain pr-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    {YourAttention.map(({ id, title, description, icon: Icon, iconStyle }) => (
                        <div key={id} className="flex items-start gap-3 rounded-xl border border-neutral-100 p-3.5">
                            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${iconStyle}`}>
                                <Icon size={16} />
                            </span>
                            <div className="min-w-0 flex-1">
                                <h3 className="text-xs font-semibold">{title}</h3>
                                <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">{description}</p>
                            </div>
                            <LuChevronRight className="mt-1 shrink-0 text-neutral-400" size={16} />
                        </div>
                    ))}
                </div>

                <button type="button" className="mt-4 flex w-full shrink-0 items-center justify-center gap-1 border-t border-neutral-100 pt-4 text-xs font-semibold text-neutral-600">
                    View all updates <LuArrowUpRight size={14} />
                </button>
            </article>
        </div>
    )
}

export default DashAttention
