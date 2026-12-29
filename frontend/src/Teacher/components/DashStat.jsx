import { Stats } from '../data/Stats'

const DashStat = () => {
  return (
    <section aria-label="Teaching overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Stats.map(({ id, title, value, badge, badgeColor, icon: Icon, iconBg }) => (
        <article
          key={id}
          className="rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-sm shadow-neutral-900/[0.02] sm:p-5"
        >
          <div className="flex items-center justify-between">
            <span className={`grid h-10 w-10 place-items-center rounded-xl ${iconBg}`}>
              <Icon size={18} />
            </span>
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${badgeColor}`}>
              {badge}
            </span>
          </div>
          <p className="mt-5 text-xs font-medium text-neutral-500">{title}</p>
          <p className="mt-1 font-display text-2xl font-bold tracking-tight">{value}</p>
        </article>
      ))}
    </section>
  )
}

export default DashStat
