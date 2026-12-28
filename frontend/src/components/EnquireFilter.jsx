import React from 'react'
import { LuSearch } from 'react-icons/lu'

const EnquireFilter = () => {
  return (
    <div>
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
    </div>
  )
}

export default EnquireFilter
