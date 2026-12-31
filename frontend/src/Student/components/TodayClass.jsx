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

const STATUS_BADGE = {
  Completed: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  'Live Now': 'bg-orange-50 text-orange-700 border-orange-200',
  Upcoming: 'bg-white text-neutral-700 border-neutral-300',
};

import { LuChevronRight, LuClock } from 'react-icons/lu'
import { Link } from 'react-router';

const TodayClass = () => {
  return (
    <section className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-4">
        <div>
            <h2 className="font-display text-lg font-bold text-neutral-950">Today’s Classes</h2>
            <p className="text-xs text-neutral-500 mt-0.5">Monday · 3 scheduled lectures</p>
        </div>
        <Link
            to="/student/timetable"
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
  )
}

export default TodayClass
