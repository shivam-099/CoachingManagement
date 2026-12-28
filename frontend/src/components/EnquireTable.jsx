import React from 'react'

const EnquireTable = () => {
  return (
    <div>
      <div className="lg:col-span-7 xl:col-span-8 bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 pl-5 pr-3">Student</th>
                <th className="py-3.5 px-3 hidden sm:table-cell">Phone</th>
                <th className="py-3.5 px-3 hidden md:table-cell">Class</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 pl-3 pr-5 text-right hidden sm:table-cell">Date</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
                {/* Selected Row */}
                <tr className="bg-neutral-50 cursor-pointer transition-colors">
                <td className="py-4 pl-5 pr-3 border-l-2 border-l-orange-600">
                    <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-semibold text-xs flex items-center justify-center shrink-0">
                        AS
                    </div>
                    <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-950 truncate">
                        Aarav Sharma
                        </div>
                        <div className="text-[11px] text-neutral-500 truncate sm:hidden">
                        9876543210 · Class 11th
                        </div>
                        <div className="text-[11px] text-neutral-400 hidden sm:block">
                        Hero Callback
                        </div>
                    </div>
                    </div>
                </td>
                <td className="py-4 px-3 text-sm text-neutral-700 whitespace-nowrap hidden sm:table-cell">
                    9876543210
                </td>
                <td className="py-4 px-3 text-xs font-medium text-neutral-600 whitespace-nowrap hidden md:table-cell">
                    Class 11th
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-orange-50 text-orange-700 border-orange-200">
                    New
                    </span>
                </td>
                <td className="py-4 pl-3 pr-5 text-right text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    28 Dec 2026
                </td>
                </tr>

                {/* Row 2 */}
                <tr className="bg-white hover:bg-neutral-50/60 cursor-pointer transition-colors">
                <td className="py-4 pl-5 pr-3 border-l-2 border-l-transparent">
                    <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-semibold text-xs flex items-center justify-center shrink-0">
                        AV
                    </div>
                    <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-950 truncate">
                        Ananya Verma
                        </div>
                        <div className="text-[11px] text-neutral-500 truncate sm:hidden">
                        9811223344 · Class 12th
                        </div>
                        <div className="text-[11px] text-neutral-400 hidden sm:block">
                        Contact Form
                        </div>
                    </div>
                    </div>
                </td>
                <td className="py-4 px-3 text-sm text-neutral-700 whitespace-nowrap hidden sm:table-cell">
                    9811223344
                </td>
                <td className="py-4 px-3 text-xs font-medium text-neutral-600 whitespace-nowrap hidden md:table-cell">
                    Class 12th
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-neutral-100 text-neutral-800 border-neutral-300">
                    Contacted
                    </span>
                </td>
                <td className="py-4 pl-3 pr-5 text-right text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    27 Dec 2026
                </td>
                </tr>

                {/* Row 3 */}
                <tr className="bg-white hover:bg-neutral-50/60 cursor-pointer transition-colors">
                <td className="py-4 pl-5 pr-3 border-l-2 border-l-transparent">
                    <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-semibold text-xs flex items-center justify-center shrink-0">
                        RP
                    </div>
                    <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-950 truncate">
                        Rohan Patel
                        </div>
                        <div className="text-[11px] text-neutral-500 truncate sm:hidden">
                        9900112233 · Class 8th-10th
                        </div>
                        <div className="text-[11px] text-neutral-400 hidden sm:block">
                        Contact Form
                        </div>
                    </div>
                    </div>
                </td>
                <td className="py-4 px-3 text-sm text-neutral-700 whitespace-nowrap hidden sm:table-cell">
                    9900112233
                </td>
                <td className="py-4 px-3 text-xs font-medium text-neutral-600 whitespace-nowrap hidden md:table-cell">
                    Class 8th-10th
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-emerald-50 text-emerald-700 border-emerald-200">
                    Enrolled
                    </span>
                </td>
                <td className="py-4 pl-3 pr-5 text-right text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    26 Dec 2026
                </td>
                </tr>

                {/* Row 4 */}
                <tr className="bg-white hover:bg-neutral-50/60 cursor-pointer transition-colors">
                <td className="py-4 pl-5 pr-3 border-l-2 border-l-transparent">
                    <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-semibold text-xs flex items-center justify-center shrink-0">
                        MN
                    </div>
                    <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-950 truncate">
                        Meera Nair
                        </div>
                        <div className="text-[11px] text-neutral-500 truncate sm:hidden">
                        9765432109 · Dropper
                        </div>
                        <div className="text-[11px] text-neutral-400 hidden sm:block">
                        Hero Callback
                        </div>
                    </div>
                    </div>
                </td>
                <td className="py-4 px-3 text-sm text-neutral-700 whitespace-nowrap hidden sm:table-cell">
                    9765432109
                </td>
                <td className="py-4 px-3 text-xs font-medium text-neutral-600 whitespace-nowrap hidden md:table-cell">
                    Class 12th Pass / Dropper
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-orange-50 text-orange-700 border-orange-200">
                    New
                    </span>
                </td>
                <td className="py-4 pl-3 pr-5 text-right text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    25 Dec 2026
                </td>
                </tr>

                {/* Row 5 */}
                <tr className="bg-white hover:bg-neutral-50/60 cursor-pointer transition-colors">
                <td className="py-4 pl-5 pr-3 border-l-2 border-l-transparent">
                    <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-semibold text-xs flex items-center justify-center shrink-0">
                        SG
                    </div>
                    <div className="min-w-0">
                        <div className="text-sm font-semibold text-neutral-950 truncate">
                        Siddharth Gupta
                        </div>
                        <div className="text-[11px] text-neutral-500 truncate sm:hidden">
                        9822334455 · Class 12th
                        </div>
                        <div className="text-[11px] text-neutral-400 hidden sm:block">
                        Manual Entry
                        </div>
                    </div>
                    </div>
                </td>
                <td className="py-4 px-3 text-sm text-neutral-700 whitespace-nowrap hidden sm:table-cell">
                    9822334455
                </td>
                <td className="py-4 px-3 text-xs font-medium text-neutral-600 whitespace-nowrap hidden md:table-cell">
                    Class 12th
                </td>
                <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-neutral-50 text-neutral-500 border-neutral-200">
                    Closed
                    </span>
                </td>
                <td className="py-4 pl-3 pr-5 text-right text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    22 Dec 2026
                </td>
                </tr>
            </tbody>
            </table>
        </div>
        </div>
    </div>
  )
}

export default EnquireTable
