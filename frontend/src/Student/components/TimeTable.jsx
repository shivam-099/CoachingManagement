import React from 'react'
import StudentLayout from './StudentLayout';
const WEEK_SCHEDULE = [
  { day: 'Monday', slots: 'Physics (8:00 AM) · Maths (10:00 AM) · Chemistry (4:00 PM)' },
  { day: 'Tuesday', slots: 'Chemistry (8:00 AM) · Physics Doubt Lab (10:30 AM) · Maths (4:00 PM)' },
  { day: 'Wednesday', slots: 'Maths (8:00 AM) · Physics (10:00 AM) · Weekly Quiz (5:00 PM)' },
  { day: 'Thursday', slots: 'Physics (8:00 AM) · Chemistry (10:00 AM) · Maths Clinic (4:00 PM)' },
  { day: 'Friday', slots: 'Chemistry (8:00 AM) · Maths (10:00 AM) · Physics (4:00 PM)' },
  { day: 'Saturday', slots: 'Full-Syllabus Mock Test (9:00 AM – 12:00 PM) · Analysis (1:30 PM)' },
];

const TimeTable = () => {
  return (
    <StudentLayout
      eyebrow="Account"
      title="Student TimeTable"
      subtitle="Manage your contact details, academic enrollment info, and alerts."
      searchPlaceholder="Search settings..."
    >
    <div>
      <section className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-50/70">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Weekly Timetable
          </h3>
        </div>
        <div className="divide-y divide-neutral-100">
          {WEEK_SCHEDULE.map((row) => (
            <div
              key={row.day}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8"
            >
              <div className="w-28 text-sm font-semibold text-neutral-950 shrink-0">{row.day}</div>
              <div className="text-sm text-neutral-600">{row.slots}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
    </StudentLayout>
  )
}

export default TimeTable
