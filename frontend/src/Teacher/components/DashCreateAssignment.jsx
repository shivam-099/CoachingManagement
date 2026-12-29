import {
  LuArrowLeft,
  LuArrowUpRight,
  LuBookOpen,
  LuCalendarDays,
  LuCheck,
  LuClock,
  LuFileText,
  LuMenu,
  LuPaperclip,
  LuSparkles,
  LuUsers,
} from 'react-icons/lu'

const DashCreateAssignment = ({ onOpenSidebar }) => {
  return (
    <main className="min-h-screen w-full min-w-0 flex-1 bg-[#f7f7f5] px-4 py-6 text-neutral-900 sm:px-6 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={onOpenSidebar}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-neutral-200 bg-white text-neutral-700 shadow-sm md:hidden"
          >
            <LuMenu size={19} />
          </button>
          <a
            href="/teacher/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <LuArrowLeft size={15} />
            Back to dashboard
          </a>
        </div>

        <header className="mb-8 flex flex-col gap-4 border-b border-neutral-200/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">
              Teacher workspace
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Create assignment
            </h1>
            <p className="mt-1.5 text-sm text-neutral-500">
              Set up and share a new task with your students.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-neutral-600">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Draft
          </span>
        </header>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <section className="min-w-0 rounded-2xl border border-neutral-200/80 bg-white shadow-sm shadow-neutral-900/[0.02]">
            <div className="border-b border-neutral-100 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-50 text-orange-700">
                  <LuFileText size={17} />
                </span>
                <div>
                  <h2 className="text-sm font-bold">Assignment details</h2>
                  <p className="mt-0.5 text-xs text-neutral-500">Add the essentials for your class.</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 px-5 py-6 sm:px-7">
              <div>
                <label htmlFor="assignment-title" className="mb-2 block text-xs font-semibold text-neutral-700">
                  Assignment title
                </label>
                <input
                  id="assignment-title"
                  type="text"
                  placeholder="e.g. Laws of Motion — Practice Set"
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/[0.04]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="assignment-subject" className="mb-2 block text-xs font-semibold text-neutral-700">
                    Subject
                  </label>
                  <div className="relative">
                    <LuBookOpen className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                    <select
                      id="assignment-subject"
                      defaultValue=""
                      className="h-11 w-full appearance-none rounded-xl border border-neutral-200 bg-white pl-10 pr-3 text-sm text-neutral-600 outline-none transition focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/[0.04]"
                    >
                      <option value="" disabled>Select a subject</option>
                      <option>Physics</option>
                      <option>Mathematics</option>
                      <option>Chemistry</option>
                      <option>Biology</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="assignment-class" className="mb-2 block text-xs font-semibold text-neutral-700">
                    Class or batch
                  </label>
                  <div className="relative">
                    <LuUsers className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                    <select
                      id="assignment-class"
                      defaultValue=""
                      className="h-11 w-full appearance-none rounded-xl border border-neutral-200 bg-white pl-10 pr-3 text-sm text-neutral-600 outline-none transition focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/[0.04]"
                    >
                      <option value="" disabled>Select a class</option>
                      <option>Class 11 · JEE A</option>
                      <option>Class 12 · JEE A</option>
                      <option>Class 12 · Board Batch</option>
                    </select>
                  </div>
                </div>
              </div>

              <fieldset>
                <legend className="mb-2.5 text-xs font-semibold text-neutral-700">Assignment type</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-orange-300 bg-orange-50/60 p-3.5">
                    <input type="radio" name="assignment-type" defaultChecked className="mt-0.5 accent-orange-600" />
                    <span>
                      <span className="block text-xs font-semibold text-neutral-900">Homework</span>
                      <span className="mt-1 block text-[11px] text-neutral-500">Independent practice for students</span>
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 p-3.5 transition-colors hover:border-neutral-300">
                    <input type="radio" name="assignment-type" className="mt-0.5 accent-orange-600" />
                    <span>
                      <span className="block text-xs font-semibold text-neutral-900">Practice test</span>
                      <span className="mt-1 block text-[11px] text-neutral-500">A timed quiz or test for your batch</span>
                    </span>
                  </label>
                </div>
              </fieldset>

              <div>
                <label htmlFor="assignment-instructions" className="mb-2 block text-xs font-semibold text-neutral-700">
                  Instructions
                </label>
                <textarea
                  id="assignment-instructions"
                  rows="5"
                  placeholder="Tell students what to complete, how to submit it, and any other helpful details..."
                  className="w-full resize-y rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-sm leading-relaxed text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/[0.04]"
                />
                <p className="mt-1.5 text-right text-[10px] text-neutral-400">Clear instructions help students get started.</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="assignment-due-date" className="mb-2 block text-xs font-semibold text-neutral-700">
                    Due date
                  </label>
                  <div className="relative">
                    <LuCalendarDays className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                    <input
                      id="assignment-due-date"
                      type="date"
                      className="h-11 w-full rounded-xl border border-neutral-200 bg-white pl-10 pr-3 text-sm text-neutral-600 outline-none transition focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/[0.04]"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="assignment-points" className="mb-2 block text-xs font-semibold text-neutral-700">
                    Total marks
                  </label>
                  <input
                    id="assignment-points"
                    type="number"
                    min="0"
                    placeholder="e.g. 50"
                    className="h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/[0.04]"
                  />
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-neutral-700">Attachments</p>
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50/70 px-4 py-6 text-center">
                  <span className="mb-2 grid h-9 w-9 place-items-center rounded-full bg-white text-neutral-500 shadow-sm">
                    <LuPaperclip size={16} />
                  </span>
                  <p className="text-xs font-semibold text-neutral-700">Add reference material</p>
                  <p className="mt-1 text-[11px] text-neutral-500">Upload notes, worksheets, or supporting files</p>
                  <button type="button" className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[11px] font-semibold text-neutral-700 shadow-sm">
                    <LuPaperclip size={13} />
                    Choose files
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-neutral-100 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
              <button type="button" className="h-10 rounded-full border border-neutral-200 px-5 text-xs font-semibold text-neutral-600 transition-colors hover:bg-neutral-50">
                Save as draft
              </button>
              <button type="button" className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800">
                Publish assignment
                <LuArrowUpRight size={14} />
              </button>
            </div>
          </section>

          <aside className="space-y-5 xl:sticky xl:top-8">
            <section className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-sm shadow-neutral-900/[0.02]">
              <div className="mb-4 flex items-center gap-2">
                <LuSparkles className="text-orange-600" size={17} />
                <h2 className="text-sm font-bold">Before you publish</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                  <LuCheck className="text-emerald-600" size={15} />
                  Add a clear assignment title
                </div>
                <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                  <LuCheck className="text-emerald-600" size={15} />
                  Select the right class or batch
                </div>
                <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                  <LuClock className="text-neutral-400" size={15} />
                  Set a due date for submissions
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-sm shadow-neutral-900/[0.02]">
              <div className="border-b border-neutral-100 px-5 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">Student preview</p>
              </div>
              <div className="p-5">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-orange-700">
                  <LuBookOpen size={12} />
                  Homework
                </div>
                <h3 className="font-display text-base font-bold tracking-tight">Your assignment title</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                  Your instructions will appear here for students to read before they begin.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-[11px] text-neutral-500">
                  <span className="inline-flex items-center gap-1.5">
                    <LuCalendarDays size={13} />
                    Due date not set
                  </span>
                  <span>— marks</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default DashCreateAssignment
