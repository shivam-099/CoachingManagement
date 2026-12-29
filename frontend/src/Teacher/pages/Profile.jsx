import { useState } from 'react'
import { Link } from 'react-router'
import {
  LuArrowLeft,
  LuArrowRight,
  LuAward,
  LuMail,
  LuMapPin,
  LuMenu,
  LuPhone,
} from 'react-icons/lu'
import Sidebar from '../components/Sidebar'

const INPUT_CLASS =
  'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-all focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5'

const ASSIGNED_BATCHES = [
  'Class 11 · JEE A',
  'Class 12 · JEE A',
  'Class 12 · Board Batch',
]

const Profile = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 md:flex-row">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col bg-white text-neutral-900">
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* Page header — mirrors DashHeader.jsx / DashCreateAssignment.jsx */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setSidebarOpen(true)}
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
                  Faculty Profile
                </div>
                <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl">
                  Your <span className="text-orange-600">profile.</span>
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-neutral-600">
                  Manage your personal details, academic credentials, and assigned batches.
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Active faculty
              </span>
            </header>
          </div>

          {/* Content split — mirrors EnquireDetail.jsx & DashCreateAssignment.jsx */}
          <section className="grid items-start gap-8 border-t border-neutral-200 pt-8 lg:grid-cols-12">
            {/* Summary Card */}
            <aside className="space-y-6 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 lg:sticky lg:top-8 lg:col-span-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-neutral-950 font-display text-lg font-bold text-white">
                  AM
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-lg font-bold tracking-tight text-neutral-950">
                    Dr. Arvind Mishra
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-orange-600">Physics · HOD</p>
                  <p className="mt-1 text-xs text-neutral-500">Ph.D., Ex-IIT Kanpur</p>
                </div>
              </div>

              <button
                type="button"
                className="w-full cursor-pointer rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
              >
                Update photo
              </button>

              <div className="space-y-3 border-t border-neutral-200/80 pt-5 text-sm text-neutral-700">
                <div className="flex items-center gap-3">
                  <LuMail className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span className="truncate text-xs">arvind.mishra@omcoachingcenter.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <LuPhone className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span className="text-xs">+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <LuMapPin className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span className="text-xs">Room 03 · Sector 4 Campus</span>
                </div>
                <div className="flex items-center gap-3">
                  <LuAward className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span className="text-xs">14+ years teaching experience</span>
                </div>
              </div>

              <div className="border-t border-neutral-200/80 pt-5">
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Assigned Batches
                </div>
                <div className="flex flex-wrap gap-2">
                  {ASSIGNED_BATCHES.map((batch) => (
                    <span
                      key={batch}
                      className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700"
                    >
                      {batch}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Details Form */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-8">
              <div className="space-y-8">
                <div className="space-y-5">
                  <h2 className="font-display text-base font-bold tracking-tight text-neutral-950">
                    Personal information
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="profile-name"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Full name
                      </label>
                      <input
                        id="profile-name"
                        type="text"
                        defaultValue="Dr. Arvind Mishra"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="profile-phone"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Phone number
                      </label>
                      <input
                        id="profile-phone"
                        type="tel"
                        defaultValue="+91 98765 43210"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="profile-email"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Email address
                      </label>
                      <input
                        id="profile-email"
                        type="email"
                        defaultValue="arvind.mishra@omcoachingcenter.com"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="profile-id"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Faculty ID
                      </label>
                      <input
                        id="profile-id"
                        type="text"
                        defaultValue="OCC-FAC-014"
                        readOnly
                        className={`${INPUT_CLASS} bg-neutral-50/70 text-neutral-500`}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-5 border-t border-neutral-100 pt-7">
                  <h2 className="font-display text-base font-bold tracking-tight text-neutral-950">
                    Academic profile
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="profile-subject"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Primary subject
                      </label>
                      <select
                        id="profile-subject"
                        defaultValue="Physics"
                        className={INPUT_CLASS}
                      >
                        <option>Physics</option>
                        <option>Mathematics</option>
                        <option>Chemistry</option>
                        <option>Biology</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="profile-role"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Designation
                      </label>
                      <input
                        id="profile-role"
                        type="text"
                        defaultValue="Head of Department"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="profile-qualifications"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Qualifications
                      </label>
                      <input
                        id="profile-qualifications"
                        type="text"
                        defaultValue="Ph.D., Ex-IIT Kanpur"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="profile-experience"
                        className="mb-1.5 block text-xs font-medium text-neutral-700"
                      >
                        Experience
                      </label>
                      <input
                        id="profile-experience"
                        type="text"
                        defaultValue="14+ years"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="profile-bio"
                      className="mb-1.5 block text-xs font-medium text-neutral-700"
                    >
                      Teaching focus
                    </label>
                    <textarea
                      id="profile-bio"
                      rows={3}
                      defaultValue="Mechanics, Electrodynamics & JEE Advanced mentoring for Classes 11–12."
                      className={`${INPUT_CLASS} resize-y leading-relaxed`}
                    />
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    className="cursor-pointer rounded-full border border-neutral-200 bg-white px-6 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    Save Changes <LuArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-neutral-400 sm:flex-row sm:px-6 lg:px-8">
            <p>© 2026 Om Coaching Center. All rights reserved.</p>
            <p>Teacher Portal · Empowering Minds · Shaping Futures</p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default Profile
