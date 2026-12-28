import React from 'react'
import { LuArrowUpRight, LuDownload, LuPlus } from 'react-icons/lu'

const adminHeader = () => {
  return (
    <div>
      <header className="bg-white/90 backdrop-blur-md border-b border-neutral-200/70 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-9 h-9 rounded-lg bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center tracking-wide">
              OM
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-orange-600 border-2 border-white" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-neutral-950 tracking-tight leading-none">
                Om Coaching Center
              </div>
              <div className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase mt-0.5">
                Admissions Admin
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
    </div>
  )
}

export default adminHeader
