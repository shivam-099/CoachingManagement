import {
  LuBell,
  LuCalendar,
  LuClock,
  LuFileText,
  LuGraduationCap,
  LuPlay,
} from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';
import TimeTable from '../components/TimeTable';
import ClassStat from '../components/ClassStat';
import TodayClass from '../components/TodayClass';

// const STATUS_BADGE = {
//   Completed: 'bg-neutral-100 text-neutral-600 border-neutral-200',
//   'Live Now': 'bg-orange-50 text-orange-700 border-orange-200',
//   Upcoming: 'bg-white text-neutral-700 border-neutral-300',
// };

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


export default function StudentClasses() {
  return (
    <StudentLayout
      eyebrow="Schedule"
      title="Classes & Timetable"
      subtitle="Track live lectures, offline classrooms, and your weekly batch plan."
      searchPlaceholder="Search subjects, faculty..."
    >

      < ClassStat />

      {/* Today's Lecture Cards */}
      <TodayClass />

      < TimeTable />

    </StudentLayout>
  );
}
