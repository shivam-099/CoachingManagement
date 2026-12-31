import React from 'react'
import { LuCircleAlert, LuCircleCheck } from 'react-icons/lu'

const FeeStats = () => {
  return (
    <div>
      <section className="border-y border-neutral-200 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            ₹90,000
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Total Annual Fee</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-emerald-700">
            ₹66,000
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium inline-flex items-center gap-1.5">
            <LuCircleCheck className="w-4 h-4 text-emerald-600" /> Paid to Date
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">
            ₹24,000
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium inline-flex items-center gap-1.5">
            <LuCircleAlert className="w-4 h-4 text-orange-600" /> Next Due · 15 Jan 2027
          </div>
        </div>
      </section>
    </div>
  )
}

export default FeeStats
