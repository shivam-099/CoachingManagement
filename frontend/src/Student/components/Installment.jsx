import React from 'react'
import { LuCreditCard, LuDownload } from 'react-icons/lu'


const STATUS_BADGE = {
  Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Upcoming: 'bg-orange-50 text-orange-700 border-orange-200',
};


const FEE_INSTALLMENTS = [
  {
    id: 'fee-1',
    title: 'Admission & Study Material Kit',
    dueDate: '10 Apr 2026',
    amount: '₹18,000',
    mode: 'UPI',
    status: 'Paid',
  },
  {
    id: 'fee-2',
    title: 'Term 1 Tuition Fee (Apr – Jul)',
    dueDate: '15 May 2026',
    amount: '₹24,000',
    mode: 'Net Banking',
    status: 'Paid',
  },
  {
    id: 'fee-3',
    title: 'Term 2 Tuition Fee (Aug – Nov)',
    dueDate: '15 Aug 2026',
    amount: '₹24,000',
    mode: 'UPI',
    status: 'Paid',
  },
  {
    id: 'fee-4',
    title: 'Term 3 Tuition Fee (Dec – Mar)',
    dueDate: '15 Jan 2027',
    amount: '₹24,000',
    mode: '—',
    status: 'Upcoming',
  },
];

const Installment = () => {
  return (
    <div>
      <section className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 pl-6 pr-3">Installment</th>
                <th className="py-3.5 px-3 hidden sm:table-cell">Due Date</th>
                <th className="py-3.5 px-3">Amount</th>
                <th className="py-3.5 px-3 hidden md:table-cell">Mode</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 pl-3 pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {FEE_INSTALLMENTS.map((fee) => (
                <tr key={fee.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-4 pl-6 pr-3">
                    <div className="text-sm font-semibold text-neutral-950">{fee.title}</div>
                    <div className="text-[11px] text-neutral-500 sm:hidden">Due {fee.dueDate}</div>
                  </td>
                  <td className="py-4 px-3 text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    {fee.dueDate}
                  </td>
                  <td className="py-4 px-3 text-sm font-semibold text-neutral-950 whitespace-nowrap">
                    {fee.amount}
                  </td>
                  <td className="py-4 px-3 text-xs text-neutral-500 whitespace-nowrap hidden md:table-cell">
                    {fee.mode}
                  </td>
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[fee.status]}`}
                    >
                      {fee.status}
                    </span>
                  </td>
                  <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                    {fee.status === 'Paid' ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 hover:text-orange-600 cursor-pointer"
                      >
                        <LuDownload className="w-3.5 h-3.5" /> Receipt
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium cursor-pointer"
                      >
                        <LuCreditCard className="w-3.5 h-3.5" /> Pay Now
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Installment
