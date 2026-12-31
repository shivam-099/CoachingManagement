import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import {
  LuCalendar,
  LuClipboardList,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuMessageSquare,
  LuTrophy,
  LuUser,
  LuWallet,
  LuX,
} from 'react-icons/lu';

const navLinkClass = ({ isActive }) =>
  `w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
    isActive
      ? 'bg-neutral-950 text-white'
      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950'
  }`;

const StudentSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Sidebar Open Button */}
      <button
        type="button"
        aria-label="Open student menu"
        onClick={() => setIsOpen(true)}
        className="fixed left-3 top-3.5 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-xs lg:hidden cursor-pointer"
      >
        <LuMenu className="h-5 w-5" />
      </button>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-neutral-950/35 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label="Student sidebar"
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 bg-white border-r border-neutral-200 flex flex-col justify-between transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Brand Header */}
          <div className="h-18 px-6 border-b border-neutral-100 flex items-center justify-between gap-3 shrink-0">
            <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 min-w-0">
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
            </Link>

            <button
              type="button"
              aria-label="Close student menu"
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
            >
              <LuX className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links with Active Route Highlighting */}
          <nav className="p-4 space-y-1 overflow-y-auto">
            <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
              Menu
            </div>

            <NavLink to="/student/dashboard" end onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <span className="flex items-center gap-3">
                  <LuLayoutDashboard
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                  />
                  <span>Overview</span>
                </span>
              )}
            </NavLink>

            <NavLink to="/student/classes" onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <LuCalendar
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                    />
                    <span>Classes</span>
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'bg-orange-50 text-orange-700 border border-orange-200/70'
                    }`}
                  >
                    3 Today
                  </span>
                </>
              )}
            </NavLink>

            <NavLink to="/student/timetable" onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <LuCalendar
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                    />
                    <span>Time Table</span>
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'bg-orange-50 text-orange-700 border border-orange-200/70'
                    }`}
                  >
                    3 Today
                  </span>
                </>
              )}
            </NavLink>

            <NavLink to="/student/assignments" onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <LuClipboardList
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                    />
                    <span>Assignments</span>
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'bg-orange-50 text-orange-700 border border-orange-200/70'
                    }`}
                  >
                    2
                  </span>
                </>
              )}
            </NavLink>

            <NavLink to="/student/results" onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <span className="flex items-center gap-3">
                  <LuTrophy
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                  />
                  <span>Results</span>
                </span>
              )}
            </NavLink>

            <NavLink to="/student/discussion" onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <span className="flex items-center gap-3">
                  <LuMessageSquare
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                  />
                  <span>Discussion</span>
                </span>
              )}
            </NavLink>

            <NavLink to="/student/fees" onClick={() => setIsOpen(false)} className={navLinkClass}>
              {({ isActive }) => (
                <span className="flex items-center gap-3">
                  <LuWallet
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                  />
                  <span>Fees</span>
                </span>
              )}
            </NavLink>

            <div className="pt-6">
              <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                Account
              </div>

              <NavLink to="/student/profile" onClick={() => setIsOpen(false)} className={navLinkClass}>
                {({ isActive }) => (
                  <span className="flex items-center gap-3">
                    <LuUser
                      className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-neutral-400'}`}
                    />
                    <span>Profile</span>
                  </span>
                )}
              </NavLink>
            </div>
          </nav>
        </div>

        {/* Bottom Student Card */}
        <div className="p-4 border-t border-neutral-100 shrink-0">
          <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/70">
            <Link
              to="/student/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2.5 min-w-0"
            >
              <div className="w-9 h-9 rounded-full bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                AS
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-950 truncate">Aarav Sharma</div>
                <div className="text-[11px] text-neutral-500 truncate">Class 11th · JEE A</div>
              </div>
            </Link>
            <Link
              to="/"
              aria-label="Logout"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-950 hover:bg-white transition-colors shrink-0"
            >
              <LuLogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default StudentSidebar;
