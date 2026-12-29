import { Link } from 'react-router'
import {
  LuArrowLeft,
  LuArrowRight,
  LuCalendarDays,
  LuMenu,
  LuPaperclip,
} from 'react-icons/lu'

const INPUT_CLASS =
  'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5'

const DashCreateAssignment = ({ onOpenSidebar }) => {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-white text-neutral-900">
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Top intro — mirrors DashHeader.jsx / EnquireStats.jsx */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={onOpenSidebar}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 md:hidden"
            >
              <LuMenu className="h-5 w-5" />
            </button>
            <Link
              to="/teacher/dashboard"
              className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              <LuArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Link>
          </div>

          <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Assignments
              </div>
              <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl">
                Create <span className="text-orange-600">assignment.</span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-neutral-600">
                Add the details below to assign homework or a practice test to your batch.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
              Draft
            </span>
          </header>
        </div>

        {/* Simple two-column form + quiet preview */}
        <section className="grid items-start gap-8 border-t border-neutral-200 pt-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-8">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="assignment-title"
                  className="mb-1.5 block text-xs font-medium text-neutral-700"
                >
                  Title
                </label>
                <input
                  id="assignment-title"
                  type="text"
                  placeholder="e.g. Laws of Motion — Practice Set"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="assignment-subject"
                    className="mb-1.5 block text-xs font-medium text-neutral-700"
                  >
                    Subject
                  </label>
                  <select id="assignment-subject" defaultValue="" className={INPUT_CLASS}>
                    <option value="" disabled>
                      Select subject
                    </option>
                    <option>Physics</option>
                    <option>Mathematics</option>
                    <option>Chemistry</option>
                    <option>Biology</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="assignment-class"
                    className="mb-1.5 block text-xs font-medium text-neutral-700"
                  >
                    Class or batch
                  </label>
                  <select id="assignment-class" defaultValue="" className={INPUT_CLASS}>
                    <option value="" disabled>
                      Select batch
                    </option>
                    <option>Class 11 · JEE A</option>
                    <option>Class 12 · JEE A</option>
                    <option>Class 12 · Board Batch</option>
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="mb-2 block text-xs font-medium text-neutral-700">Type</legend>
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950 has-[:checked]:border-neutral-950 has-[:checked]:bg-neutral-950 has-[:checked]:text-white">
                    <input type="radio" name="assignment-type" defaultChecked className="sr-only" />
                    Homework
                  </label>
                  <label className="cursor-pointer rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950 has-[:checked]:border-neutral-950 has-[:checked]:bg-neutral-950 has-[:checked]:text-white">
                    <input type="radio" name="assignment-type" className="sr-only" />
                    Practice test
                  </label>
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="assignment-instructions"
                  className="mb-1.5 block text-xs font-medium text-neutral-700"
                >
                  Instructions
                </label>
                <textarea
                  id="assignment-instructions"
                  rows={4}
                  placeholder="Write clear instructions for students..."
                  className={`${INPUT_CLASS} resize-y leading-relaxed`}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="assignment-due-date"
                    className="mb-1.5 block text-xs font-medium text-neutral-700"
                  >
                    Due date
                  </label>
                  <input id="assignment-due-date" type="date" className={INPUT_CLASS} />
                </div>
                <div>
                  <label
                    htmlFor="assignment-points"
                    className="mb-1.5 block text-xs font-medium text-neutral-700"
                  >
                    Total marks
                  </label>
                  <input
                    id="assignment-points"
                    type="number"
                    min="0"
                    placeholder="e.g. 50"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 px-4 py-3">
                <div className="flex items-center gap-2.5 text-xs text-neutral-600">
                  <LuPaperclip className="h-4 w-4 text-neutral-500" />
                  <span>Attach notes or worksheet (optional)</span>
                </div>
                <button
                  type="button"
                  className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
                >
                  Choose file
                </button>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  className="cursor-pointer rounded-full border border-neutral-200 bg-white px-6 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
                >
                  Save draft
                </button>
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  Publish Assignment <LuArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <aside className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 lg:sticky lg:top-8 lg:col-span-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              Student Preview
            </div>
            <div className="mt-4 inline-flex rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700">
              Homework
            </div>
            <h2 className="mt-3 font-display text-lg font-bold tracking-tight text-neutral-950">
              Your assignment title
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              Instructions for your students will appear here before they begin.
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-neutral-200/80 pt-4 text-xs text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <LuCalendarDays className="h-3.5 w-3.5" />
                No due date
              </span>
              <span className="font-medium text-neutral-700">— marks</span>
            </div>
          </aside>
        </section>
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-neutral-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Om Coaching Center. All rights reserved.</p>
          <p>Teacher Portal · Empowering Minds · Shaping Futures</p>
        </div>
      </footer>
    </div>
  )
}

export default DashCreateAssignment
