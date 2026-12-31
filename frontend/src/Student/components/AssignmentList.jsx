import React, { useState } from 'react'
import { LuCalendar, LuCircleCheck, LuFileText, LuGraduationCap, LuUpload } from 'react-icons/lu'

const STATUS_BADGE = {
  Pending: 'bg-orange-50 text-orange-700 border-orange-200',
  Submitted: 'bg-neutral-100 text-neutral-800 border-neutral-300',
  Graded: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'DPP #18 — Rotational Dynamics Problem Sheet',
    subject: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    due: 'Due Tomorrow · 6:00 PM',
    status: 'Pending',
    marks: '30 Marks',
    description: 'Solve questions 1–20 including numericals on angular momentum conservation.',
  },
  {
    id: 'asg-2',
    title: 'Worksheet 09 — Definite Integrals (JEE Main Level)',
    subject: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    due: 'Due 31 Dec 2026',
    status: 'Pending',
    marks: '40 Marks',
    description: 'Complete King’s property and Leibniz rule exercises before Wednesday’s clinic.',
  },
  {
    id: 'asg-3',
    title: 'NCERT Practice — Named Organic Reactions',
    subject: 'Chemistry',
    teacher: 'Prof. Neha Kulkarni',
    due: 'Submitted 26 Dec 2026',
    status: 'Submitted',
    marks: '25 Marks',
    description: 'Compiled reaction mechanisms with reagents, intermediates, and exceptions.',
  },
  {
    id: 'asg-4',
    title: 'Unit Review — Work, Energy & Power',
    subject: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    due: 'Graded 21 Dec 2026',
    status: 'Graded',
    marks: '28 / 30',
    description: 'Clean derivations. Review Q14 on variable-force spring compression.',
  },
  {
    id: 'asg-5',
    title: 'Chapter Quiz — Matrices & Determinants',
    subject: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    due: 'Graded 18 Dec 2026',
    status: 'Graded',
    marks: '36 / 40',
    description: 'Strong accuracy on Cramer’s rule. Practice adjoint determinant shortcuts.',
  },
];


const AssignmentList = () => {

    const [filter, setFilter] = useState('All');
    const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);

    const visible =
    filter === 'All' ? assignments : assignments.filter((item) => item.status === filter);

    const handleMarkSubmitted = (id) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Submitted', due: 'Submitted just now' } : item
      )
    );
  };

  return (
    <div>
      <section className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100 overflow-hidden">
        {visible.length === 0 ? (
          <div className="py-16 px-6 text-center space-y-2">
            <LuCircleCheck className="w-8 h-8 mx-auto text-neutral-300" />
            <div className="text-sm font-semibold text-neutral-950">All caught up</div>
            <p className="text-xs text-neutral-500">
              No assignments found in the “{filter}” filter right now.
            </p>
          </div>
        ) : (
          visible.map((item) => (
            <div
              key={item.id}
              className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-neutral-50/60 transition-colors"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-orange-600">{item.subject}</span>
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[item.status]}`}
                  >
                    {item.status}
                  </span>
                  <span className="text-xs font-medium text-neutral-400">{item.marks}</span>
                </div>

                <h2 className="text-sm sm:text-base font-semibold text-neutral-950">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl leading-relaxed">
                  {item.description}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-neutral-500 pt-0.5">
                  <span className="inline-flex items-center gap-1.5">
                    <LuGraduationCap className="w-3.5 h-3.5 text-neutral-400" />
                    {item.teacher}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <LuCalendar className="w-3.5 h-3.5 text-neutral-400" />
                    {item.due}
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                {item.status === 'Pending' ? (
                  <button
                    type="button"
                    onClick={() => handleMarkSubmitted(item.id)}
                    className="w-full md:w-auto px-5 py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LuUpload className="w-3.5 h-3.5" /> Submit Work
                  </button>
                ) : (
                  <button
                    type="button"
                    className="w-full md:w-auto px-5 py-2.5 rounded-full border border-neutral-200 hover:border-neutral-900 text-neutral-800 text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LuFileText className="w-3.5 h-3.5" /> View Sheet
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  )
}

export default AssignmentList
