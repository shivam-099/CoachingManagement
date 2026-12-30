import { Link } from 'react-router';
import { LuBell, LuSearch } from 'react-icons/lu';
import StudentSidebar from './StudentSidebar';
import StudentFooter from './StudentFooter';

const StudentLayout = ({
  eyebrow,
  title,
  subtitle,
  action = null,
  searchPlaceholder = 'Search classes, notes...',
  children,
}) => {
  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased flex selection:bg-neutral-900 selection:text-white">
      <StudentSidebar />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-18 bg-white/90 backdrop-blur-md border-b border-neutral-200/70 pl-16 pr-4 sm:pr-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="text-sm font-semibold text-neutral-950 truncate lg:hidden">
              {title}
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
                placeholder={searchPlaceholder}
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

            <Link
              to="/student/profile"
              aria-label="Student profile"
              className="w-9 h-9 rounded-full bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center shrink-0 hover:bg-neutral-800 transition-colors"
            >
              AS
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                {eyebrow}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
                {title}
              </h1>
              {subtitle && <p className="text-sm text-neutral-500">{subtitle}</p>}
            </div>

            {action && <div className="self-start sm:self-auto">{action}</div>}
          </div>

          {children} 
        </main>

        <StudentFooter />
      </div>
    </div>
  );
};

export default StudentLayout;
