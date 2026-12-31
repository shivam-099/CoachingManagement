import React from 'react'
import { LuChevronRight } from 'react-icons/lu'
import { Link } from 'react-router'

const DUE_ASSIGNMENTS = [
  {
    id: 'asg-1',
    subject: 'Physics',
    title: 'DPP #18 — Rotational Dynamics Problem Sheet',
    due: 'Due Tomorrow · 6:00 PM',
    marks: '30 Marks',
  },
  {
    id: 'asg-2',
    subject: 'Mathematics',
    title: 'Worksheet 09 — Definite Integrals (JEE Main Level)',
    due: 'Due 31 Dec 2026',
    marks: '40 Marks',
  },
];

const DueAssignment = () => {
  return (
    <div>
      <section className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-neutral-950">Due Soon</h2>
            <Link
            to="/student/assignments"
            className="text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1"
            >
            View all <LuChevronRight className="w-3.5 h-3.5" />
            </Link>
        </div>
        <div className="space-y-3">
            {DUE_ASSIGNMENTS.map((item) => (
            <div
                key={item.id}
                className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/70 space-y-1.5"
            >
                <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-orange-600">{item.subject}</span>
                <span className="text-[11px] text-neutral-500">{item.marks}</span>
                </div>
                <div className="text-sm font-medium text-neutral-950">{item.title}</div>
                <div className="text-xs text-neutral-500">{item.due}</div>
            </div>
            ))}
        </div>
        </section>
    </div>
  )
}

export default DueAssignment
