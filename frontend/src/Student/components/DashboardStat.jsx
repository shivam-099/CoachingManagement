import React from 'react'

const DashboardStat = () => {
  return (
    <div>
      <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">94%</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Attendance</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">2</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            Pending Assignments
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">82%</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Latest Mock Score</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">#4</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Batch Rank</div>
        </div>
      </section>
    </div>
  )
}

export default DashboardStat
