const EnquireTable = ({record}) => {
  return (
    <div>
      <div className="lg:w-[700px] h-[400px]  lg:col-span-7 xl:col-span-8 bg-white border border-neutral-200 rounded-2xl overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead className="">
                <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 ">
                <th className="py-3.5 pl-5 pr-3">Student</th>
                <th className="py-3.5 px-3 hidden sm:table-cell">Phone</th>
                <th className="py-3.5 px-3 hidden md:table-cell">Class</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 pl-3 pr-5 text-right hidden sm:table-cell">Date</th>
                </tr>
            </thead>
            <tbody className="divide-neutral-100">

                {
                    record.map((std, index) => (
                        <tr key={index} className="bg-neutral-50 cursor-pointer transition-colors">
                        <td className="py-4 pl-5 pr-3 border-l-2 border-l-orange-600">
                            <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-semibold text-xs flex items-center justify-center shrink-0">
                                {std.enquiry_name.slice(0, 2).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                                <div className="text-sm font-semibold text-neutral-950 truncate">
                                {std.enquiry_name}
                                </div>
                                <div className="text-[11px] text-neutral-500 truncate sm:hidden">
                                {std.number} · {std.target_class}
                                </div>
                            </div>
                            </div>
                        </td>
                        <td className="py-4 px-3 text-sm text-neutral-700 whitespace-nowrap hidden sm:table-cell">
                            {std.number}
                        </td>
                        <td className="py-4 px-3 text-xs font-medium text-neutral-600 whitespace-nowrap hidden md:table-cell">
                            {std.target_class}
                        </td>
                        <td className="py-4 px-3 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-orange-50 text-orange-700 border-orange-200">
                            New
                            </span>
                        </td>
                        <td className="py-4 pl-3 pr-5 text-right text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                            {std.date}
                        </td>
                        </tr>
                    ))
                }



            </tbody>
            </table>
        </div>
        </div>
    </div>
  )
}

export default EnquireTable
