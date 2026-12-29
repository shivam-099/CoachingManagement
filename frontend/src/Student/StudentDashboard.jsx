import { useState } from 'react';
import {
  LuArrowRight,
  LuBell,
  LuBookOpen,
  LuCalendar,
  LuChevronRight,
  LuCircleAlert,
  LuCircleCheck,
  LuClipboardList,
  LuClock,
  LuCreditCard,
  LuDownload,
  LuFileText,
  LuGraduationCap,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuMessageSquare,
  LuPlay,
  LuSearch,
  LuSettings,
  LuTrendingUp,
  LuTrophy,
  LuUser,
  LuWallet,
  LuX,
} from 'react-icons/lu';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LuLayoutDashboard },
  { id: 'classes', label: 'Classes', icon: LuCalendar, badge: '3 Today' },
  { id: 'subjects', label: 'Subjects', icon: LuBookOpen },
  { id: 'assignments', label: 'Assignments', icon: LuClipboardList, badge: '2' },
  { id: 'results', label: 'Results', icon: LuTrophy },
  { id: 'discussion', label: 'Discussion', icon: LuMessageSquare },
  { id: 'fees', label: 'Fees', icon: LuWallet },
];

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

const SUBJECTS = [
  {
    name: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    chaptersDone: 14,
    totalChapters: 18,
    progress: 78,
    nextTopic: 'Gravitation & Orbital Motion',
    resources: 42,
  },
  {
    name: 'Chemistry',
    teacher: 'Prof. Neha Kulkarni',
    chaptersDone: 12,
    totalChapters: 16,
    progress: 75,
    nextTopic: 'Electrochemistry Numericals',
    resources: 38,
  },
  {
    name: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    chaptersDone: 15,
    totalChapters: 19,
    progress: 79,
    nextTopic: 'Differential Equations',
    resources: 51,
  },
  {
    name: 'English & Aptitude',
    teacher: 'Ms. Priya Menon',
    chaptersDone: 8,
    totalChapters: 10,
    progress: 80,
    nextTopic: 'Reading Comprehension Drills',
    resources: 19,
  },
];

const ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'DPP #18 — Rotational Dynamics Problem Sheet',
    subject: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    due: 'Due Tomorrow · 6:00 PM',
    status: 'Pending',
    marks: '30 Marks',
  },
  {
    id: 'asg-2',
    title: 'Worksheet 09 — Definite Integrals (JEE Main Level)',
    subject: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    due: 'Due 31 Dec 2026',
    status: 'Pending',
    marks: '40 Marks',
  },
  {
    id: 'asg-3',
    title: 'NCERT Practice — Named Organic Reactions',
    subject: 'Chemistry',
    teacher: 'Prof. Neha Kulkarni',
    due: 'Submitted 26 Dec 2026',
    status: 'Submitted',
    marks: '25 Marks',
  },
  {
    id: 'asg-4',
    title: 'Unit Review — Work, Energy & Power',
    subject: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    due: 'Graded 21 Dec 2026',
    status: 'Graded',
    marks: '28 / 30',
  },
  {
    id: 'asg-5',
    title: 'Chapter Quiz — Matrices & Determinants',
    subject: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    due: 'Graded 18 Dec 2026',
    status: 'Graded',
    marks: '36 / 40',
  },
];

const RESULTS = [
  {
    id: 'res-1',
    exam: 'Monthly Mock Test #06',
    type: 'JEE Main Pattern',
    date: '22 Dec 2026',
    score: '246 / 300',
    percent: '82.0%',
    rank: 'Rank #4',
    status: 'Top 5%',
  },
  {
    id: 'res-2',
    exam: 'Physics Part Test — Mechanics II',
    type: 'Subject Test',
    date: '15 Dec 2026',
    score: '88 / 100',
    percent: '88.0%',
    rank: 'Rank #2',
    status: 'Excellent',
  },
  {
    id: 'res-3',
    exam: 'Chemistry Unit Test — Organic I',
    type: 'Subject Test',
    date: '08 Dec 2026',
    score: '79 / 100',
    percent: '79.0%',
    rank: 'Rank #7',
    status: 'Good',
  },
  {
    id: 'res-4',
    exam: 'Monthly Mock Test #05',
    type: 'JEE Main Pattern',
    date: '24 Nov 2026',
    score: '231 / 300',
    percent: '77.0%',
    rank: 'Rank #6',
    status: 'Improving',
  },
];

const DISCUSSIONS = [
  {
    id: 'dis-1',
    title: 'Shortcut to identify rolling without slipping in inclined plane questions?',
    subject: 'Physics',
    author: 'Aarav Sharma',
    initials: 'AS',
    time: '2 hours ago',
    replies: 4,
    status: 'Answered',
  },
  {
    id: 'dis-2',
    title: 'Confusion between SN1 and SN2 rearrangement steps in DPP #16 Q7',
    subject: 'Chemistry',
    author: 'Riya Kapoor',
    initials: 'RK',
    time: '5 hours ago',
    replies: 2,
    status: 'Open',
  },
  {
    id: 'dis-3',
    title: 'Best order to attempt Physics vs Maths in 3-hour CBT mock tests?',
    subject: 'General',
    author: 'Kabir Verma',
    initials: 'KV',
    time: 'Yesterday',
    replies: 9,
    status: 'Answered',
  },
];

const FEE_INSTALLMENTS = [
  {
    id: 'fee-1',
    title: 'Admission & Study Material Kit',
    dueDate: '10 Apr 2026',
    amount: '₹18,000',
    mode: 'UPI',
    status: 'Paid',
  },
  {
    id: 'fee-2',
    title: 'Term 1 Tuition Fee (Apr – Jul)',
    dueDate: '15 May 2026',
    amount: '₹24,000',
    mode: 'Net Banking',
    status: 'Paid',
  },
  {
    id: 'fee-3',
    title: 'Term 2 Tuition Fee (Aug – Nov)',
    dueDate: '15 Aug 2026',
    amount: '₹24,000',
    mode: 'UPI',
    status: 'Paid',
  },
  {
    id: 'fee-4',
    title: 'Term 3 Tuition Fee (Dec – Mar)',
    dueDate: '15 Jan 2027',
    amount: '₹24,000',
    mode: '—',
    status: 'Upcoming',
  },
];

const STATUS_BADGE = {
  Completed: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  'Live Now': 'bg-orange-50 text-orange-700 border-orange-200',
  Upcoming: 'bg-white text-neutral-700 border-neutral-300',
  Pending: 'bg-orange-50 text-orange-700 border-orange-200',
  Submitted: 'bg-neutral-100 text-neutral-800 border-neutral-300',
  Graded: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Answered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Open: 'bg-orange-50 text-orange-700 border-orange-200',
  Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const TAB_HEADERS = {
  overview: {
    eyebrow: 'Student Portal',
    title: 'Welcome back, Aarav',
    subtitle: 'Class 11th · IIT-JEE Morning Batch A · Roll No. OM-26-114',
  },
  classes: {
    eyebrow: 'Schedule',
    title: 'Classes & Timetable',
    subtitle: 'Track live lectures, offline classrooms, and your weekly batch plan.',
  },
  subjects: {
    eyebrow: 'Curriculum',
    title: 'Subjects & Syllabus',
    subtitle: 'Monitor chapter completion and access curated study booklets.',
  },
  assignments: {
    eyebrow: 'Coursework',
    title: 'Assignments & DPPs',
    subtitle: 'Review pending practice sheets, submission status, and faculty grades.',
  },
  results: {
    eyebrow: 'Performance',
    title: 'Test Results',
    subtitle: 'Scores, percentages, and batch ranks across mock and unit exams.',
  },
  discussion: {
    eyebrow: 'Doubt Forum',
    title: 'Class Discussion',
    subtitle: 'Ask subject doubts and learn from mentor and peer explanations.',
  },
  fees: {
    eyebrow: 'Accounts',
    title: 'Fees & Receipts',
    subtitle: 'View installment history, pending dues, and downloadable receipts.',
  },
};

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [assignmentFilter, setAssignmentFilter] = useState('All');

  const header = TAB_HEADERS[activeTab];
  const filteredAssignments =
    assignmentFilter === 'All'
      ? ASSIGNMENTS
      : ASSIGNMENTS.filter((item) => item.status === assignmentFilter);

  const handleNavClick = (id) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased flex selection:bg-neutral-900 selection:text-white">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-neutral-950/35 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 bg-white border-r border-neutral-200 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Brand Mark */}
          <div className="h-18 px-6 border-b border-neutral-100 flex items-center justify-between gap-3 shrink-0">
            <a href="/" className="flex items-center gap-3 min-w-0">
              <div className="relative w-9 h-9 rounded-lg bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center tracking-wide shrink-0">
                OM
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-orange-600 border-2 border-white" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm text-neutral-950 tracking-tight leading-none truncate">
                  Om Coaching Center
                </div>
                <div className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase mt-1">
                  Student Portal
                </div>
              </div>
            </a>

            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
            >
              <LuX className="w-4 h-4" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="p-4 space-y-1 overflow-y-auto">
            <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
              Menu
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/15 text-white'
                          : 'bg-orange-50 text-orange-700 border border-orange-200/70'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-6">
              <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                Account
              </div>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <LuUser className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Profile</span>
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <LuSettings className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Settings</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Bottom Student Card */}
        <div className="p-4 border-t border-neutral-100 shrink-0">
          <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                AS
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-950 truncate">Aarav Sharma</div>
                <div className="text-[11px] text-neutral-500 truncate">Class 11th · JEE A</div>
              </div>
            </div>
            <a
              href="/"
              aria-label="Logout"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-950 hover:bg-white transition-colors shrink-0"
            >
              <LuLogOut className="w-4 h-4" />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-18 bg-white/90 backdrop-blur-md border-b border-neutral-200/70 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-neutral-700 hover:bg-neutral-100 cursor-pointer"
            >
              <LuMenu className="w-5 h-5" />
            </button>
            <div className="text-sm font-semibold text-neutral-950 truncate lg:hidden">
              {header.title}
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs text-neutral-500 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
              <span>Batch 2026–27 · Session Active</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block w-56 md:w-64">
              <LuSearch className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search classes, notes..."
                className="w-full pl-9 pr-3.5 py-2 rounded-full bg-white border border-neutral-200 text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative p-2.5 rounded-full border border-neutral-200 bg-white hover:border-neutral-400 text-neutral-700 transition-colors cursor-pointer"
            >
              <LuBell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-orange-600" />
            </button>

            <div className="w-9 h-9 rounded-full bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
              AS
            </div>
          </div>
        </header>

        {/* Active View Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 space-y-10">
          {/* Page Intro */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                {header.eyebrow}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
                {header.title}
              </h1>
              <p className="text-sm text-neutral-500">{header.subtitle}</p>
            </div>

            {activeTab === 'overview' && (
              <button
                type="button"
                onClick={() => setActiveTab('classes')}
                className="self-start sm:self-auto bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <LuPlay className="w-3.5 h-3.5" /> Join Live Class
              </button>
            )}
          </div>

          {/* ───────── OVERVIEW TAB ───────── */}
          {activeTab === 'overview' && (
            <>
              {/* Hairline Stats Strip */}
              <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
                    94%
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">Attendance</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold tracking-tight text-orange-600">
                    2
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                    Pending Assignments
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
                    82%
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                    Latest Mock Score
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
                    #4
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">Batch Rank</div>
                </div>
              </section>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Today's Classes */}
                <section className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display text-lg font-bold text-neutral-950">
                        Today’s Classes
                      </h2>
                      <p className="text-xs text-neutral-500 mt-0.5">Monday · 3 scheduled lectures</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('classes')}
                      className="text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1 cursor-pointer"
                    >
                      Full timetable <LuChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-neutral-100">
                    {TODAY_CLASSES.map((cls) => (
                      <div
                        key={cls.id}
                        className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-orange-600">
                              {cls.subject}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_BADGE[cls.status]}`}
                            >
                              {cls.status}
                            </span>
                          </div>
                          <div className="text-sm font-semibold text-neutral-950 truncate">
                            {cls.topic}
                          </div>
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

                {/* Pending Assignments & Fee Summary */}
                <div className="lg:col-span-5 space-y-6">
                  <section className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-lg font-bold text-neutral-950">Due Soon</h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('assignments')}
                        className="text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1 cursor-pointer"
                      >
                        View all <LuChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      {ASSIGNMENTS.filter((a) => a.status === 'Pending').map((item) => (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/70 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-orange-600">
                              {item.subject}
                            </span>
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
                      Term 3 installment due on <span className="font-medium text-neutral-900">15 Jan 2027</span>.
                      3 of 4 installments paid.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('fees')}
                      className="w-full py-2.5 rounded-full border border-neutral-300 hover:border-neutral-950 text-xs font-medium text-neutral-950 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      View Fee Ledger <LuArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </section>
                </div>
              </div>

              {/* Subject Progress Row */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-neutral-950">
                    Syllabus Progress
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('subjects')}
                    className="text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1 cursor-pointer"
                  >
                    All subjects <LuChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {SUBJECTS.map((sub) => (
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
            </>
          )}

          {/* ───────── CLASSES TAB ───────── */}
          {activeTab === 'classes' && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-3 gap-5">
                {TODAY_CLASSES.map((cls) => (
                  <div
                    key={cls.id}
                    className="bg-white border border-neutral-200 rounded-2xl p-6 flex flex-col justify-between gap-5"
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
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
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
                      <div className="w-28 text-sm font-semibold text-neutral-950 shrink-0">
                        {row.day}
                      </div>
                      <div className="text-sm text-neutral-600">{row.slots}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ───────── SUBJECTS TAB ───────── */}
          {activeTab === 'subjects' && (
            <div className="grid md:grid-cols-2 gap-6">
              {SUBJECTS.map((sub) => (
                <div
                  key={sub.name}
                  className="bg-white border border-neutral-200 hover:border-neutral-400 rounded-2xl p-6 sm:p-7 transition-colors space-y-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-neutral-50 border border-neutral-200 flex items-center justify-center text-neutral-900">
                        <LuBookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="font-display text-lg font-bold text-neutral-950">
                          {sub.name}
                        </h2>
                        <p className="text-xs text-neutral-500">{sub.teacher}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-orange-600">{sub.progress}%</span>
                  </div>

                  <div className="space-y-2">
                    <div className="h-2 rounded-full bg-neutral-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-neutral-950"
                        style={{ width: `${sub.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-neutral-500">
                      <span>
                        {sub.chaptersDone} / {sub.totalChapters} chapters done
                      </span>
                      <span>{sub.resources} study files</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                    <div className="text-xs text-neutral-500 truncate">
                      Next: <span className="font-medium text-neutral-900">{sub.nextTopic}</span>
                    </div>
                    <button
                      type="button"
                      className="shrink-0 text-xs font-medium text-neutral-950 hover:text-orange-600 inline-flex items-center gap-1 cursor-pointer"
                    >
                      Open notes <LuArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ───────── ASSIGNMENTS TAB ───────── */}
          {activeTab === 'assignments' && (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {['All', 'Pending', 'Submitted', 'Graded'].map((filter) => {
                  const active = assignmentFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setAssignmentFilter(filter)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-neutral-950 text-white border-neutral-950'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100 overflow-hidden">
                {filteredAssignments.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/60 transition-colors"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-orange-600">{item.subject}</span>
                        <span
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-950">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {item.teacher} · {item.due} · {item.marks}
                      </p>
                    </div>

                    <button
                      type="button"
                      className={`shrink-0 px-5 py-2 rounded-full text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                        item.status === 'Pending'
                          ? 'bg-neutral-950 hover:bg-neutral-800 text-white'
                          : 'border border-neutral-200 hover:border-neutral-900 text-neutral-800'
                      }`}
                    >
                      {item.status === 'Pending' ? 'Submit Work' : 'View Sheet'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ───────── RESULTS TAB ───────── */}
          {activeTab === 'results' && (
            <div className="space-y-8">
              <div className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-neutral-950">81.5%</div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">Average Score</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-orange-600">88.0%</div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">Highest Test</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-neutral-950">#4</div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">Current Rank</div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-neutral-950 inline-flex items-center gap-1.5">
                    +5% <LuTrendingUp className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                    vs Last Month
                  </div>
                </div>
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        <th className="py-3.5 pl-6 pr-3">Exam</th>
                        <th className="py-3.5 px-3 hidden sm:table-cell">Date</th>
                        <th className="py-3.5 px-3">Score</th>
                        <th className="py-3.5 px-3 hidden md:table-cell">Percent</th>
                        <th className="py-3.5 px-3">Rank</th>
                        <th className="py-3.5 pl-3 pr-6 text-right">Report</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {RESULTS.map((row) => (
                        <tr key={row.id} className="hover:bg-neutral-50/60 transition-colors">
                          <td className="py-4 pl-6 pr-3">
                            <div className="text-sm font-semibold text-neutral-950">{row.exam}</div>
                            <div className="text-[11px] text-neutral-500">{row.type}</div>
                          </td>
                          <td className="py-4 px-3 text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                            {row.date}
                          </td>
                          <td className="py-4 px-3 text-sm font-semibold text-neutral-950 whitespace-nowrap">
                            {row.score}
                          </td>
                          <td className="py-4 px-3 text-xs font-semibold text-orange-600 whitespace-nowrap hidden md:table-cell">
                            {row.percent}
                          </td>
                          <td className="py-4 px-3 whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-neutral-100 text-neutral-800 border-neutral-200">
                              {row.rank}
                            </span>
                          </td>
                          <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                            <button
                              type="button"
                              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 hover:text-orange-600 cursor-pointer"
                            >
                              <LuDownload className="w-3.5 h-3.5" /> PDF
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ───────── DISCUSSION TAB ───────── */}
          {activeTab === 'discussion' && (
            <div className="space-y-6">
              <div className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-neutral-950">
                  Post a New Doubt
                </h2>
                <textarea
                  rows={3}
                  placeholder="Describe your question, chapter name, or DPP problem number..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all resize-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <select
                    aria-label="Choose subject"
                    className="px-4 py-2 rounded-full bg-white border border-neutral-200 text-xs font-medium text-neutral-700 outline-none focus:border-neutral-900 cursor-pointer"
                  >
                    <option>Physics</option>
                    <option>Chemistry</option>
                    <option>Mathematics</option>
                    <option>General</option>
                  </select>
                  <button
                    type="button"
                    className="bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    Post Question
                  </button>
                </div>
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100 overflow-hidden">
                {DISCUSSIONS.map((thread) => (
                  <div
                    key={thread.id}
                    className="p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-neutral-50/60 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 text-xs font-semibold flex items-center justify-center shrink-0">
                        {thread.initials}
                      </div>
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-semibold text-orange-600">
                            {thread.subject}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_BADGE[thread.status]}`}
                          >
                            {thread.status}
                          </span>
                        </div>
                        <h3 className="text-sm font-semibold text-neutral-950 leading-snug">
                          {thread.title}
                        </h3>
                        <p className="text-xs text-neutral-500">
                          {thread.author} · {thread.time} · {thread.replies} replies
                        </p>
                      </div>
                    </div>

                    <LuChevronRight className="w-4 h-4 text-neutral-400 shrink-0 mt-1" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ───────── FEES TAB ───────── */}
          {activeTab === 'fees' && (
            <div className="space-y-8">
              <div className="border-y border-neutral-200 py-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-neutral-950">₹90,000</div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                    Total Annual Fee
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-emerald-700">₹66,000</div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium inline-flex items-center gap-1.5">
                    <LuCircleCheck className="w-4 h-4 text-emerald-600" /> Paid to Date
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-display text-3xl font-bold text-orange-600">₹24,000</div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium inline-flex items-center gap-1.5">
                    <LuCircleAlert className="w-4 h-4 text-orange-600" /> Next Due · 15 Jan 2027
                  </div>
                </div>
              </div>

              <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                        <th className="py-3.5 pl-6 pr-3">Installment</th>
                        <th className="py-3.5 px-3 hidden sm:table-cell">Due Date</th>
                        <th className="py-3.5 px-3">Amount</th>
                        <th className="py-3.5 px-3 hidden md:table-cell">Mode</th>
                        <th className="py-3.5 px-3">Status</th>
                        <th className="py-3.5 pl-3 pr-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {FEE_INSTALLMENTS.map((fee) => (
                        <tr key={fee.id} className="hover:bg-neutral-50/60 transition-colors">
                          <td className="py-4 pl-6 pr-3 text-sm font-semibold text-neutral-950">
                            {fee.title}
                          </td>
                          <td className="py-4 px-3 text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                            {fee.dueDate}
                          </td>
                          <td className="py-4 px-3 text-sm font-semibold text-neutral-950 whitespace-nowrap">
                            {fee.amount}
                          </td>
                          <td className="py-4 px-3 text-xs text-neutral-500 whitespace-nowrap hidden md:table-cell">
                            {fee.mode}
                          </td>
                          <td className="py-4 px-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[fee.status]}`}
                            >
                              {fee.status}
                            </span>
                          </td>
                          <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                            {fee.status === 'Paid' ? (
                              <button
                                type="button"
                                className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 hover:text-orange-600 cursor-pointer"
                              >
                                <LuDownload className="w-3.5 h-3.5" /> Receipt
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium cursor-pointer"
                              >
                                <LuCreditCard className="w-3.5 h-3.5" /> Pay Now
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Minimal White Footer */}
        <footer className="bg-white border-t border-neutral-200 px-4 sm:px-6 lg:px-10 py-5 mt-8">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
            <p>© 2026 Om Coaching Center · Student Dashboard</p>
            <p>Empowering Minds · Shaping Futures</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
