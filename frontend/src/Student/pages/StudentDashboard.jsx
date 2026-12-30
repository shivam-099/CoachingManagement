import { Link } from 'react-router';
import {
  LuArrowRight,
  LuChevronRight,
  LuClock,
  LuPlay,
  LuWallet,
} from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';

const TODAY_CLASSES = [
  {
    id: 'cls-1',
    subject: 'Physics',
    topic: 'Rotational Motion — Moment of Inertia',
    teacher: 'Dr. Arvind Mishra',
    time: '08:00 AM – 09:30 AM',
    room: 'Room 204 · Offline',
    status: 'Completed',
  },
  {
    id: 'cls-2',
    subject: 'Mathematics',
    topic: 'Definite Integration & Properties',
    teacher: 'Mr. Rajesh Tiwari',
    time: '10:00 AM – 11:30 AM',
    room: 'Room 201 · Offline',
    status: 'Live Now',
  },
  {
    id: 'cls-3',
    subject: 'Chemistry',
    topic: 'Organic Reaction Mechanisms — Part III',
    teacher: 'Prof. Neha Kulkarni',
    time: '04:00 PM – 05:30 PM',
    room: 'Room 206 · Hybrid',
    status: 'Upcoming',
  },
];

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

const SUBJECT_PROGRESS = [
  { name: 'Physics', chaptersDone: 14, totalChapters: 18, progress: 78 },
  { name: 'Chemistry', chaptersDone: 12, totalChapters: 16, progress: 75 },
  { name: 'Mathematics', chaptersDone: 15, totalChapters: 19, progress: 79 },
  { name: 'English & Aptitude', chaptersDone: 8, totalChapters: 10, progress: 80 },
];

const STATUS_BADGE = {
  Completed: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  'Live Now': 'bg-orange-50 text-orange-700 border-orange-200',
  Upcoming: 'bg-white text-neutral-700 border-neutral-300',
};

export default function StudentDashboard() {
  return (
    <StudentLayout
      eyebrow="Student Portal"
      title="Welcome back, Aarav"
      subtitle="Class 11th · IIT-JEE Morning Batch A · Roll No. OM-26-114"
      action={
        <Link
          to="/student/classes"
          className="bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-2"
        >
          <LuPlay className="w-3.5 h-3.5" /> Join Live Class
        </Link>
      }
    >
      {/* Hairline Stats Strip */}
      <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">94%</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Attendance</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">2</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            Pending Assignments
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">82%</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Latest Mock Score</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">#4</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Batch Rank</div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Today's Classes */}
        <section className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-neutral-950">Today’s Classes</h2>
              <p className="text-xs text-neutral-500 mt-0.5">Monday · 3 scheduled lectures</p>
            </div>
            <Link
              to="/student/classes"
              className="text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1"
            >
              Full timetable <LuChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-neutral-100">
            {TODAY_CLASSES.map((cls) => (
              <div
                key={cls.id}
                className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-orange-600">{cls.subject}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_BADGE[cls.status]}`}
                    >
                      {cls.status}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-neutral-950 truncate">{cls.topic}</div>
                  <div className="text-xs text-neutral-500">
                    {cls.teacher} · {cls.room}
                  </div>
                </div>
                <div className="text-xs font-medium text-neutral-600 whitespace-nowrap inline-flex items-center gap-1.5">
                  <LuClock className="w-3.5 h-3.5 text-neutral-400" />
                  {cls.time}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Due Soon & Fee Status */}
        <div className="lg:col-span-5 space-y-6">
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

          <section className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Fee Status
                </div>
                <div className="font-display text-2xl font-bold text-neutral-950 mt-0.5">
                  ₹24,000 <span className="text-xs font-medium text-neutral-500">upcoming</span>
                </div>
              </div>
              <span className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-900">
                <LuWallet className="w-5 h-5" />
              </span>
            </div>
            <p className="text-xs text-neutral-500">
              Term 3 installment due on{' '}
              <span className="font-medium text-neutral-900">15 Jan 2027</span>. 3 of 4 installments
              paid.
            </p>
            <Link
              to="/student/fees"
              className="w-full py-2.5 rounded-full border border-neutral-300 hover:border-neutral-950 text-xs font-medium text-neutral-950 transition-colors inline-flex items-center justify-center gap-1.5"
            >
              View Fee Ledger <LuArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </div>
      </div>

      {/* Syllabus Progress Row */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-neutral-950">Syllabus Progress</h2>
          <Link
            to="/student/results"
            className="text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1"
          >
            View results <LuChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUBJECT_PROGRESS.map((sub) => (
            <div
              key={sub.name}
              className="bg-white border border-neutral-200 rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-neutral-950">{sub.name}</span>
                <span className="text-xs font-bold text-orange-600">{sub.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-neutral-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-neutral-950"
                  style={{ width: `${sub.progress}%` }}
                />
              </div>
              <div className="text-[11px] text-neutral-500">
                {sub.chaptersDone} of {sub.totalChapters} chapters completed
              </div>
            </div>
          ))}
        </div>
      </section>
    </StudentLayout>
  );
}
