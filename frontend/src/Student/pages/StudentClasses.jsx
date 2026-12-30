import {
  LuBell,
  LuCalendar,
  LuClock,
  LuFileText,
  LuGraduationCap,
  LuPlay,
} from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';

const STATUS_BADGE = {
  Completed: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  'Live Now': 'bg-orange-50 text-orange-700 border-orange-200',
  Upcoming: 'bg-white text-neutral-700 border-neutral-300',
};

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

const WEEK_SCHEDULE = [
  { day: 'Monday', slots: 'Physics (8:00 AM) · Maths (10:00 AM) · Chemistry (4:00 PM)' },
  { day: 'Tuesday', slots: 'Chemistry (8:00 AM) · Physics Doubt Lab (10:30 AM) · Maths (4:00 PM)' },
  { day: 'Wednesday', slots: 'Maths (8:00 AM) · Physics (10:00 AM) · Weekly Quiz (5:00 PM)' },
  { day: 'Thursday', slots: 'Physics (8:00 AM) · Chemistry (10:00 AM) · Maths Clinic (4:00 PM)' },
  { day: 'Friday', slots: 'Chemistry (8:00 AM) · Maths (10:00 AM) · Physics (4:00 PM)' },
  { day: 'Saturday', slots: 'Full-Syllabus Mock Test (9:00 AM – 12:00 PM) · Analysis (1:30 PM)' },
];

export default function StudentClasses() {
  return (
    <StudentLayout
      eyebrow="Schedule"
      title="Classes & Timetable"
      subtitle="Track live lectures, offline classrooms, and your weekly batch plan."
      searchPlaceholder="Search subjects, faculty..."
    >
      {/* Attendance Strip */}
      <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">94%</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Overall Attendance</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">3</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Classes Today</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">142</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Lectures Attended</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">18</div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Weekly Hours</div>
        </div>
      </section>

      {/* Today's Lecture Cards */}
      <section className="grid md:grid-cols-3 gap-5">
        {TODAY_CLASSES.map((cls) => (
          <div
            key={cls.id}
            className="bg-white border border-neutral-200 hover:border-neutral-400 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-orange-600">{cls.subject}</span>
                <span
                  className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[cls.status]}`}
              >
                  {cls.status}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-neutral-950 leading-snug">
                {cls.topic}
              </h2>
              <div className="space-y-1.5 text-xs text-neutral-500">
                <div className="flex items-center gap-2">
                  <LuGraduationCap className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{cls.teacher}</span>
                </div>
                <div className="flex items-center gap-2">
                  <LuClock className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{cls.time}</span>
              </div>
                <div className="flex items-center gap-2">
                  <LuCalendar className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{cls.room}</span>
                </div>
              </div>
          </div>

            <button
              type="button"
              className={`w-full py-2.5 rounded-full text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                cls.status === 'Live Now'
                  ? 'bg-neutral-950 hover:bg-neutral-800 text-white'
                  : 'border border-neutral-200 hover:border-neutral-900 text-neutral-800'
              }`}
            >
              {cls.status === 'Live Now' ? (
                <>
                  <LuPlay className="w-3.5 h-3.5" /> Join Class
                </>
              ) : cls.status === 'Completed' ? (
                <>
                  <LuFileText className="w-3.5 h-3.5" /> View Lecture Notes
                </>
              ) : (
                <>
                  <LuBell className="w-3.5 h-3.5" /> Set Reminder
                </>
              )}
            </button>
          </div>
        ))}
      </section>

      {/* Weekly Timetable */}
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
    </StudentLayout>
  );
}
