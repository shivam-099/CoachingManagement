import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import Sidebar from '../components/Sidebar'
import {
    LuArrowRight,
    LuBookOpen,
    LuCalendarDays,
    LuClock3,
    LuMenu,
    LuSearch,
    LuUsers,
} from 'react-icons/lu'

const classes = [
    {
        id: 1,
        name: 'Class 10 · Mathematics',
        subject: 'Mathematics',
        batch: 'Batch A · 2026–27',
        students: 32,
        room: 'Room 04',
        schedule: 'Mon, Wed, Fri · 9:00 AM',
        nextClass: 'Today, 9:00 AM',
        progress: 72,
        initials: 'M',
        color: 'bg-orange-50 text-orange-700',
    },
    {
        id: 2,
        name: 'Class 9 · Mathematics',
        subject: 'Mathematics',
        batch: 'Batch B · 2026–27',
        students: 28,
        room: 'Room 02',
        schedule: 'Mon, Tue, Thu · 11:30 AM',
        nextClass: 'Today, 11:30 AM',
        progress: 58,
        initials: 'M',
        color: 'bg-amber-50 text-amber-700',
    },
    {
        id: 3,
        name: 'Class 8 · Science',
        subject: 'Science',
        batch: 'Batch A · 2026–27',
        students: 24,
        room: 'Lab 01',
        schedule: 'Tue, Thu, Sat · 2:00 PM',
        nextClass: 'Tomorrow, 2:00 PM',
        progress: 64,
        initials: 'S',
        color: 'bg-emerald-50 text-emerald-700',
    },
    {
        id: 4,
        name: 'Class 7 · Mathematics',
        subject: 'Mathematics',
        batch: 'Batch C · 2026–27',
        students: 30,
        room: 'Room 03',
        schedule: 'Wed, Fri, Sat · 4:00 PM',
        nextClass: 'Tomorrow, 4:00 PM',
        progress: 46,
        initials: 'M',
        color: 'bg-sky-50 text-sky-700',
    },
]

const filters = ['All classes', 'Mathematics', 'Science']

const Myclasses = ({ onOpenSidebar }) => {
    const [activeFilter, setActiveFilter] = useState('All classes')
    const [search, setSearch] = useState('')
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const visibleClasses = useMemo(() => {
        const query = search.trim().toLowerCase()
        return classes.filter((classItem) => {
            const matchesFilter = activeFilter === 'All classes' || classItem.subject === activeFilter
            const matchesSearch =
                !query || `${classItem.name} ${classItem.batch} ${classItem.room}`.toLowerCase().includes(query)
            return matchesFilter && matchesSearch
        })
    }, [activeFilter, search])

    return (
        <div className="flex min-h-screen flex-col bg-white text-neutral-900 md:flex-row">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex min-w-0 flex-1 flex-col bg-white text-neutral-900">
            <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:space-y-10 lg:px-8 lg:py-12">
                <header className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div className="flex items-start gap-3">
                        <button
                            type="button"
                            aria-label="Open navigation menu"
                            onClick={onOpenSidebar ?? (() => setSidebarOpen(true))}
                            className="mt-1 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 md:hidden"
                        >
                            <LuMenu className="h-5 w-5" />
                        </button>
                        <div className="space-y-3">
                            <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                                Teacher workspace
                            </div>
                            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-[2.75rem]">
                                My <span className="text-orange-600">classes.</span>
                            </h1>
                            <p className="max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                                Keep track of your batches, students, and upcoming class sessions.
                            </p>
                        </div>
                    </div>
                    <Link
                        to="/teacher/assignments"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                    >
                        Assignments <LuArrowRight className="h-4 w-4" />
                    </Link>
                </header>

                <section aria-label="Class summary" className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8">
                    {[
                        { label: 'Active classes', value: '04', icon: LuBookOpen },
                        { label: 'Total students', value: '114', icon: LuUsers },
                        { label: 'Sessions this week', value: '12', icon: LuCalendarDays },
                    ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-center gap-3 border-y border-neutral-200 py-5 sm:gap-4 sm:py-6">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-700">
                                <Icon className="h-5 w-5" />
                            </span>
                            <div>
                                <div className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                                    {value}
                                </div>
                                <div className="text-xs font-medium text-neutral-600 sm:text-sm">{label}</div>
                            </div>
                        </div>
                    ))}
                </section>

                <section className="space-y-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="space-y-1.5">
                            <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">Your teaching groups</div>
                            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                                Class overview
                            </h2>
                        </div>
                        <label className="flex h-11 w-full items-center gap-2.5 rounded-full border border-neutral-200 px-4 text-neutral-400 transition-colors focus-within:border-orange-500 sm:max-w-xs">
                            <LuSearch className="h-4 w-4 shrink-0" />
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search classes"
                                aria-label="Search classes"
                                className="min-w-0 flex-1 bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                            />
                        </label>
                    </div>

                    <div className="flex flex-wrap gap-2" aria-label="Filter classes">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                onClick={() => setActiveFilter(filter)}
                                aria-pressed={activeFilter === filter}
                                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                                    activeFilter === filter
                                        ? 'bg-neutral-950 text-white'
                                        : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {visibleClasses.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 xl:gap-5">
                            {visibleClasses.map((classItem) => (
                                <article
                                    key={classItem.id}
                                    className="group rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:border-neutral-300 hover:shadow-[0_14px_36px_-24px_rgba(0,0,0,0.22)] sm:p-6"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold ${classItem.color}`}>
                                                {classItem.initials}
                                            </span>
                                            <div className="min-w-0">
                                                <h3 className="font-display text-base font-bold tracking-tight text-neutral-950 sm:text-lg">
                                                    {classItem.name}
                                                </h3>
                                                <p className="mt-0.5 text-xs font-medium text-neutral-500">{classItem.batch}</p>
                                            </div>
                                        </div>
                                        <span className="rounded-full border border-neutral-200 px-2.5 py-1 text-[11px] font-semibold text-neutral-600">
                                            Active
                                        </span>
                                    </div>

                                    <div className="mt-5 grid grid-cols-2 gap-3 border-y border-neutral-100 py-4">
                                        <div className="flex items-center gap-2 text-xs text-neutral-600">
                                            <LuUsers className="h-4 w-4 text-neutral-400" />
                                            {classItem.students} students
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-neutral-600">
                                            <LuBookOpen className="h-4 w-4 text-neutral-400" />
                                            {classItem.room}
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-neutral-600">
                                            <LuCalendarDays className="h-4 w-4 text-neutral-400" />
                                            <span className="truncate">{classItem.schedule}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs font-medium text-orange-700">
                                            <LuClock3 className="h-4 w-4 shrink-0" />
                                            {classItem.nextClass}
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-4">
                                        <div className="min-w-0 flex-1">
                                            <div className="mb-1.5 flex justify-between text-[11px] text-neutral-500">
                                                <span>Course progress</span>
                                                <span className="font-semibold text-neutral-700">{classItem.progress}%</span>
                                            </div>
                                            <div className="h-1.5 overflow-hidden rounded-full bg-neutral-100">
                                                <div className="h-full rounded-full bg-orange-600" style={{ width: `${classItem.progress}%` }} />
                                            </div>
                                        </div>
                                        <Link
                                            to="/teacher/assignments"
                                            aria-label={`View assignments for ${classItem.name}`}
                                            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-200 text-neutral-600 transition-all group-hover:border-orange-600 group-hover:text-orange-700"
                                        >
                                            <LuArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-neutral-300 px-5 py-12 text-center">
                            <p className="font-display text-lg font-bold text-neutral-900">No classes found</p>
                            <p className="mt-1 text-sm text-neutral-500">Try another search or choose a different subject.</p>
                        </div>
                    )}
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

export default Myclasses
