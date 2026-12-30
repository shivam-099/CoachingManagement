
import { studentStats } from '../data/StuStats'

const StuStats = () => {
  return (
    <section
      aria-label="Student overview"
      className="grid grid-cols-2 gap-6 border-y border-neutral-200 py-7 sm:gap-8 sm:py-9 lg:grid-cols-4"
    >
      {studentStats.map(({ id, value, title, description, valueColor }) => (
        <div key={id} className="space-y-1.5">
          <p
            className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${valueColor}`}
          >
            {value}
          </p>
          <p className="text-xs font-medium text-neutral-600 sm:text-sm">{title}</p>
          <p className="text-xs text-neutral-400">{description}</p>
        </div>
      ))}
    </section>
  )
}

export default StuStats
