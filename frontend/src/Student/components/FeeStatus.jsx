import React from 'react'
import { LuArrowRight, LuWallet } from 'react-icons/lu'
import { Link } from 'react-router'

const FeeStatus = () => {
  return (
    <div>
      <section className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
            <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Fee Status
            </div>
            <div className="font-display text-2xl font-bold text-neutral-950 mt-0.5">
                ₹24,000 <span className="text-xs font-medium text-neutral-500">upcoming</span>
            </div>
            </div>
            <span className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-900">
            <LuWallet className="w-5 h-5" />
            </span>
        </div>
        <p className="text-xs text-neutral-500">
            Term 3 installment due on{' '}
            <span className="font-medium text-neutral-900">15 Jan 2027</span>. 3 of 4 installments
            paid.
        </p>
        <Link
            to="/student/fees"
            className="w-full py-2.5 rounded-full border border-neutral-300 hover:border-neutral-950 text-xs font-medium text-neutral-950 transition-colors inline-flex items-center justify-center gap-1.5"
        >
            View Fee Ledger <LuArrowRight className="w-3.5 h-3.5" />
        </Link>
        </section>
    </div>
  )
}

export default FeeStatus
