import React from 'react'
import { LuShield } from 'react-icons/lu'

const FeeScholarship = () => {
  return (
    <div>
      <section className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-900 shrink-0">
            <LuShield className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-neutral-950">
              Merit Scholarship Applied (20%)
            </h2>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Online receipts are generated immediately after verification. For fee queries, reach
              the accounts desk at <span className="font-medium text-neutral-900">+91 98765 43210</span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FeeScholarship
