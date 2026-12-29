import {
  LuBookOpen,
  LuCalendarDays,
  LuClipboardCheck,
  LuLayoutDashboard,
  LuSettings,
  LuUsers,
} from 'react-icons/lu'
import { CgProfile } from 'react-icons/cg';
import { HiOutlineDocumentAdd } from "react-icons/hi";
import { MdOutlineMarkUnreadChatAlt } from "react-icons/md";
import { GiNotebook } from "react-icons/gi";

export const Side = [
  {
    name: 'Dashboard',
    icon: LuLayoutDashboard,
    to: '/teacher/dashboard',
    active: true,
  },
  { name: 'My classes', icon: LuBookOpen, to: '/teacher/classes' },
  { name: 'Students', icon: LuUsers, to: '/teacher/students' },
  { name: 'Assignments', icon: LuClipboardCheck, to: '/teacher/assignments' },
  { name: 'Submissions', icon: HiOutlineDocumentAdd, to: '/teacher/assignments' },
  { name: 'Group Chat', icon: MdOutlineMarkUnreadChatAlt , to: '/teacher/assignments' },
  { name: 'Notice', icon: GiNotebook , to: '/teacher/assignments' },
  { name: 'Profile', icon: CgProfile, to: '/teacher/profile' },
  { name: 'Schedule', icon: LuCalendarDays, to: '/teacher/schedule' },
  { name: 'Settings', icon: LuSettings, to: '/teacher/settings' },
]
