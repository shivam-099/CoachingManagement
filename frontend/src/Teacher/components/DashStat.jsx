import { Stats } from '../data/Stats'

const DashStat = () => {
  return (
    <section
      aria-label="Teaching overview"
      className="grid grid-cols-2 gap-8 border-y border-neutral-200 py-8 sm:py-10 lg:grid-cols-4"
    >
      {Stats.map(({ id, title, value, badge, valueColor }) => (
        <div key={id} className="space-y-1.5">
          <div
            className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${
              valueColor || 'text-neutral-950'
            }`}
          >
            {value}
          </div>
          <div className="text-xs font-medium text-neutral-600 sm:text-sm">{title}</div>
          <div className="text-xs text-neutral-400">{badge}</div>
        </div>
      ))}
    </section>
  )
}

export default DashStat
