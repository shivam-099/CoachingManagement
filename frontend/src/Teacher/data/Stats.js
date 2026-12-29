import {
  LuBookOpen,
  LuCheck,
  LuClipboardCheck,
  LuUser,
} from 'react-icons/lu'

export const Stats = [
  {
    id: 1,
    title: 'Total students',
    value: 128,
    badge: '+8 this month',
    badgeColor: 'text-emerald-700 bg-emerald-100',
    icon: LuUser,
    iconBg: 'bg-blue-100 text-blue-600',
  },
  {
    id: 2,
    title: 'Classes today',
    value: 4,
    badge: '2 completed',
    badgeColor: 'text-neutral-600 bg-neutral-100',
    icon: LuBookOpen,
    iconBg: 'bg-sky-100 text-sky-700',
  },
  {
    id: 3,
    title: 'Pending assignments',
    value: 12,
    badge: 'Needs review',
    badgeColor: 'text-orange-700 bg-orange-100',
    icon: LuClipboardCheck,
    iconBg: 'bg-violet-100 text-violet-700',
  },
  {
    id: 4,
    title: 'Average attendance',
    value: '94%',
    badge: 'On track',
    badgeColor: 'text-emerald-700 bg-emerald-100',
    icon: LuCheck,
    iconBg: 'bg-emerald-100 text-emerald-700',
  },
]