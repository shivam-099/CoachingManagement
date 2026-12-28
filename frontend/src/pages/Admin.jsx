import {
  LuArrowUpRight,
  LuCalendar,
  LuClock,
  LuDownload,
  LuGraduationCap,
  LuMessageSquare,
  LuPencil,
  LuPhone,
  LuPlus,
  LuSave,
  LuSearch,
  LuTrash2,
} from 'react-icons/lu';

export default function Admin() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col">
      
      <header className="bg-white/90 border-b border-neutral-200/70 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-lg bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center tracking-wide">
              OM
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-orange-600 border-2 border-white" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-neutral-950 tracking-tight leading-none">
                Om Coaching Center
              </div>
              <div className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase mt-0.5">
                 Admin Panel
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-200 bg-white hover:border-neutral-400 text-xs font-medium text-neutral-700 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              <LuDownload className="w-3.5 h-3.5" /> Export CSV
            </button>
            <button
              type="button"
              className="bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LuPlus className="w-4 h-4" />
              <span>Add Enquiry</span>
            </button>
            <a
              href="/"
              className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-950 pl-2 transition-colors"
            >
              View Site <LuArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-10">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
              Enquiry Records
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
              Student Enquiries
            </h1>
            <p className="text-sm text-neutral-600 max-w-xl">
              Review, filter, follow up, and store details for every student entered through the
              callback and admission enquiry forms.
            </p>
          </div>
          <button
            type="button"
            className="sm:hidden inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-neutral-200 bg-white text-xs font-medium text-neutral-700 cursor-pointer"
          >
            <LuDownload className="w-3.5 h-3.5" /> Export CSV
          </button>
        </div>

        {/* Hairline Summary Stats Strip */}
        <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
              120
            </div>
            <div className="text-xs sm:text-sm text-neutral-500 font-medium">Total Enquiries</div>
          </div>
          <div className="space-y-1">
            <div className="font-display text-3xl font-bold tracking-tight text-orange-600">
              18
            </div>
            <div className="text-xs sm:text-sm text-neutral-500 font-medium">New / Pending</div>
          </div>
          <div className="space-y-1">
            <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
              34
            </div>
            <div className="text-xs sm:text-sm text-neutral-500 font-medium">Contacted</div>
          </div>
          <div className="space-y-1">
            <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
              56
            </div>
            <div className="text-xs sm:text-sm text-neutral-500 font-medium">Enrolled</div>
          </div>
        </section>

        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border bg-neutral-950 text-white border-neutral-950 cursor-pointer"
            >
              All <span className="ml-1.5 text-neutral-300">120</span>
            </button>
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              New <span className="ml-1.5 text-neutral-400">18</span>
            </button>
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              Contacted <span className="ml-1.5 text-neutral-400">34</span>
            </button>
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              Enrolled <span className="ml-1.5 text-neutral-400">56</span>
            </button>
            <button
              type="button"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              Closed <span className="ml-1.5 text-neutral-400">12</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 lg:w-auto">
            <div className="relative sm:w-64">
              <LuSearch className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search name, phone, notes..."
                className="w-full pl-9 pr-3.5 py-2 rounded-full bg-white border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all"
              />
            </div>

            <select
              aria-label="Filter by class"
              className="px-4 py-2 rounded-full bg-white border border-neutral-200 text-xs sm:text-sm font-medium text-neutral-700 outline-none focus:border-neutral-900 cursor-pointer"
            >
              <option>All Classes</option>
              <option>Class 8th-10th</option>
              <option>Class 11th</option>
              <option>Class 12th</option>
              <option>Class 12th Pass / Dropper</option>
            </select>
          </div>
        </div>

        {/* Master–Detail Layout */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Student List Table */}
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

          {/* Student Details Panel */}
          <aside className="lg:col-span-5 xl:col-span-4 bg-white border border-neutral-200 rounded-2xl p-6 lg:sticky lg:top-24 space-y-6">
            {/* Identity Header */}
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-full bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                AS
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-neutral-950 truncate">
                  Aarav Sharma
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-orange-50 text-orange-700 border-orange-200">
                    New
                  </span>
                  <span className="text-[11px] text-neutral-400">Hero Callback</span>
                </div>
              </div>
            </div>

            {/* Contact & Metadata */}
            <div className="space-y-3 pt-4 border-t border-neutral-100 text-sm">
              <div className="flex items-center gap-3 text-neutral-700">
                <LuPhone className="w-4 h-4 text-neutral-400 shrink-0" />
                <a
                  href="tel:9876543210"
                  className="font-medium text-neutral-950 hover:text-orange-600 transition-colors"
                >
                  9876543210
                </a>
              </div>
              <div className="flex items-center gap-3 text-neutral-700">
                <LuGraduationCap className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Class 11th</span>
              </div>
              <div className="flex items-center gap-3 text-neutral-500 text-xs">
                <LuCalendar className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Submitted 28 Dec 2026, 12:15 PM</span>
              </div>
            </div>

            {/* Student Message */}
            <div className="pt-4 border-t border-neutral-100 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <LuMessageSquare className="w-3.5 h-3.5" /> Student Message
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed bg-neutral-50 border border-neutral-200/70 rounded-xl p-3.5">
                Looking for morning IIT-JEE batch timings and scholarship test details.
              </p>
            </div>

            {/* Status Switcher */}
            <div className="pt-4 border-t border-neutral-100 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <LuClock className="w-3.5 h-3.5" /> Update Status
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="px-3 py-2 rounded-xl text-xs font-medium border bg-neutral-950 text-white border-neutral-950 cursor-pointer"
                >
                  New
                </button>
                <button
                  type="button"
                  className="px-3 py-2 rounded-xl text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
                >
                  Contacted
                </button>
                <button
                  type="button"
                  className="px-3 py-2 rounded-xl text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
                >
                  Enrolled
                </button>
                <button
                  type="button"
                  className="px-3 py-2 rounded-xl text-xs font-medium border bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
                >
                  Closed
                </button>
              </div>
            </div>

            {/* Counselor Notes */}
            <div className="pt-4 border-t border-neutral-100 space-y-2.5">
              <label
                htmlFor="counselor-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-500"
              >
                Counselor Notes
              </label>
              <textarea
                id="counselor-notes"
                rows={3}
                defaultValue="Requested callback after 5 PM."
                placeholder="Add call summary, demo slot, or follow-up reminder..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-neutral-300 bg-white hover:border-neutral-950 text-xs font-medium text-neutral-900 transition-colors cursor-pointer"
                >
                  <LuSave className="w-3.5 h-3.5" /> Save Notes
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-neutral-100 space-y-2.5">
              <a
                href="tel:9876543210"
                className="w-full bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-medium py-2.5 rounded-full transition-colors inline-flex items-center justify-center gap-2"
              >
                <LuPhone className="w-4 h-4" /> Call Student
              </a>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="px-3 py-2 rounded-full border border-neutral-200 hover:border-neutral-400 text-xs font-medium text-neutral-700 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LuPencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  className="px-3 py-2 rounded-full border border-neutral-200 hover:border-red-300 hover:text-red-600 text-xs font-medium text-neutral-600 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LuTrash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Minimal White Footer */}
      <footer className="bg-white border-t border-neutral-200 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
          <p>© 2026 Om Coaching Center · Admissions Console</p>
          <p>Empowering Minds · Shaping Futures</p>
        </div>
      </footer>
    </div>
  );
}
