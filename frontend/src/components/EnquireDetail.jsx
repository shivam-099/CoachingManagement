import React from 'react'
import { LuCalendar, LuClock, LuGraduationCap, LuMessageSquare, LuPencil, LuPhone, LuSave, LuTrash2 } from 'react-icons/lu'

const EnquireDetail = () => {
  return (
    <div>
      <aside className="lg:col-span-5 xl:col-span-4 bg-white border border-neutral-200 rounded-2xl px-6 py-9 lg:top-24 space-y-6">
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

          </aside>
    </div>
  )
}

export default EnquireDetail
