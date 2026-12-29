import {
  LuBookOpen,
  LuCalendarDays,
  LuClipboardCheck,
  LuFileText,
  LuMessageSquare,
  LuUsers,
} from 'react-icons/lu'

export const YourAttention = [
  {
    id: 1,
    title: '12 assignments to review',
    description: 'Class 12 Physics · Submitted today',
    icon: LuClipboardCheck,
    iconStyle: 'border border-orange-200 bg-orange-50 text-orange-600',
  },
  {
    id: 2,
    title: 'Attendance not marked',
    description: 'Mathematics · Class 11 · 28 students',
    icon: LuUsers,
    iconStyle: 'border border-orange-200 bg-orange-50 text-orange-600',
  },
  {
    id: 3,
    title: 'Upcoming parent meeting',
    description: 'Tomorrow · 10:30 AM · Room 02',
    icon: LuCalendarDays,
    iconStyle: 'border border-neutral-200/80 bg-neutral-50 text-neutral-900',
  },
  {
    id: 4,
    title: 'Lesson plan not submitted',
    description: 'Chemistry · Class 12 · Due today',
    icon: LuFileText,
    iconStyle: 'border border-neutral-200/80 bg-neutral-50 text-neutral-900',
  },
  {
    id: 5,
    title: 'Student query awaiting response',
    description: 'Aarav Sharma · Mathematics · 2 hours ago',
    icon: LuMessageSquare,
    iconStyle: 'border border-orange-200 bg-orange-50 text-orange-600',
  },
  {
    id: 6,
    title: 'Syllabus progress update due',
    description: 'JEE Batch A · Submit by Friday',
    icon: LuBookOpen,
    iconStyle: 'border border-neutral-200/80 bg-neutral-50 text-neutral-900',
  },
]