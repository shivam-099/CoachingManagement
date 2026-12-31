import React from 'react'

const ClassStat = () => {
  return (
    <div>
      <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">94%</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Overall Attendance</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">3</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Classes Today</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">142</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Lectures Attended</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">18</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Weekly Hours</div>
        </div>
      </section>
    </div>
  )
}

export default ClassStat
