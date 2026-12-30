import {
  LuCircleAlert,
  LuCircleCheck,
  LuCreditCard,
  LuDownload,
  LuShield,
} from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';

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

const STATUS_BADGE = {
  Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Upcoming: 'bg-orange-50 text-orange-700 border-orange-200',
};

export default function StudentFees() {
  return (
    <StudentLayout
      eyebrow="Accounts"
      title="Fees & Receipts"
      subtitle="View installment history, pending dues, and downloadable receipts."
      searchPlaceholder="Search receipts, installments..."
    >
      {/* Summary Strip */}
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

      {/* Installment Ledger */}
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

      {/* Scholarship & Payment Note */}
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
    </StudentLayout>
  );
}
