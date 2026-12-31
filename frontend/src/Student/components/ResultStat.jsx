import React from 'react'
import { LuTrendingUp } from 'react-icons/lu'

const ResultStat = () => {
  return (
    <div>
      <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            81.5%
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Average Score</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">
            88.0%
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Highest Test</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">#4</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Current Rank</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950 inline-flex items-center gap-1.5">
            +5% <LuTrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">vs Last Month</div>
        </div>
      </section>
    </div>
  )
}

export default ResultStat
