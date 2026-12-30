import { LuUsers } from "react-icons/lu"
import { students } from '../data/Student'

const StuAllStudents = () => {
  return (
    <div>
      <section aria-labelledby="student-list-heading" className="space-y-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 text-orange-600">
                  <LuUsers className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-widest">Roster</span>
                </div>
                <h2
                  id="student-list-heading"
                  className="font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl"
                >
                  All students
                </h2>
              </div>
              <div className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-500">
                {students.length} students
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-neutral-200">
              <div className="hidden grid-cols-[minmax(220px,1.5fr)_minmax(180px,1fr)_100px_100px_140px] gap-4 border-b border-neutral-200 bg-neutral-50 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 md:grid">
                <span>Student</span>
                <span>Class</span>
                <span>Attendance</span>
                <span>Avg. score</span>
                <span>Status</span>
              </div>
              <div
                aria-label="Student roster"
                className="h-[480px] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                tabIndex={0}
              >
                <ul className="divide-y divide-neutral-100">
                  {students.map((student) => (
                    <li
                      key={student.email}
                      className="grid gap-4 px-4 py-4 transition-colors hover:bg-neutral-50/70 sm:px-5 md:grid-cols-[minmax(220px,1.5fr)_minmax(180px,1fr)_100px_100px_140px] md:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-50 font-display text-xs font-bold text-orange-700">
                          {student.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-neutral-950">{student.name}</p>
                          <p className="truncate text-xs text-neutral-500">{student.email}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-neutral-500 md:hidden">Class</p>
                        <p className="text-sm text-neutral-700">{student.className}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-neutral-500 md:hidden">Attendance</p>
                        <p
                          className={`text-sm font-semibold ${
                            student.attendance < 85 ? 'text-orange-600' : 'text-neutral-900'
                          }`}
                        >
                          {student.attendance}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-neutral-500 md:hidden">Avg. score</p>
                        <p className="text-sm font-semibold text-neutral-900">{student.score}%</p>
                      </div>
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                            student.status === 'Active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-orange-50 text-orange-700'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {student.status}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
    </div>
  )
}

export default StuAllStudents
