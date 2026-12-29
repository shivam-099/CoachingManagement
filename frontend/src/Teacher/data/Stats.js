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
    valueColor: 'text-neutral-950',
    badgeColor: 'border border-emerald-200 bg-emerald-50 text-emerald-700',
    icon: LuUser,
    iconBg: 'border border-neutral-200/80 bg-neutral-50 text-neutral-900',
  },
  {
    id: 2,
    title: 'Classes today',
    value: 4,
    badge: '2 completed',
    valueColor: 'text-neutral-950',
    badgeColor: 'border border-neutral-200 bg-neutral-50 text-neutral-600',
    icon: LuBookOpen,
    iconBg: 'border border-neutral-200/80 bg-neutral-50 text-neutral-900',
  },
  {
    id: 3,
    title: 'Pending assignments',
    value: 12,
    badge: 'Needs review',
    valueColor: 'text-orange-600',
    badgeColor: 'border border-orange-200 bg-orange-50 text-orange-700',
    icon: LuClipboardCheck,
    iconBg: 'border border-orange-200 bg-orange-50 text-orange-600',
  },
  {
    id: 4,
    title: 'Average attendance',
    value: '94%',
    badge: 'On track',
    valueColor: 'text-neutral-950',
    badgeColor: 'border border-emerald-200 bg-emerald-50 text-emerald-700',
    icon: LuCheck,
    iconBg: 'border border-neutral-200/80 bg-neutral-50 text-neutral-900',
  },
]