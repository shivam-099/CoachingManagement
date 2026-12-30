import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { LuArrowUpRight, LuDownload, LuMenu, LuPlus, LuX } from 'react-icons/lu';
import NAV_LINKS from '../data/nav';

const EnquireHeader = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsSidebarOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSidebarOpen]);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <header className="bg-white/90 backdrop-blur-md border-b border-neutral-200/70 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-lg bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center tracking-wide">
              OM
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-orange-600 border-2 border-white" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-neutral-950 tracking-tight leading-none">
                Om Coaching Center
              </div>
              <div className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase mt-0.5">
                Admin Panel
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-200 bg-white hover:border-neutral-400 text-xs font-medium text-neutral-700 hover:text-neutral-950 transition-colors cursor-pointer"
            >
              <LuDownload className="w-3.5 h-3.5" /> Export CSV
            </button>
            <button
              type="button"
              className="hidden sm:inline-flex bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 rounded-full transition-colors items-center gap-1.5 cursor-pointer"
            >
              <LuPlus className="w-4 h-4" />
              <span>Add Enquiry</span>
            </button>
            <Link
              to="/"
              className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-neutral-950 pl-2 transition-colors"
            >
              View Site <LuArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile 3-Dash Menu Button */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isSidebarOpen}
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <LuMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Backdrop */}
      <div
        aria-hidden="true"
        onClick={closeSidebar}
        className={`md:hidden fixed inset-0 z-50 bg-neutral-950/35 backdrop-blur-xs transition-opacity duration-200 ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Navigation Sidebar Drawer */}
      <aside
        aria-label="Mobile navigation"
        className={`md:hidden fixed top-0 right-0 z-50 h-full w-72 max-w-[82vw] bg-white border-l border-neutral-200 flex flex-col justify-between shadow-[0_0_50px_-15px_rgba(0,0,0,0.25)] transition-transform duration-250 ease-out ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Sidebar Header */}
          <div className="h-18 px-5 border-b border-neutral-100 flex items-center justify-between gap-3 shrink-0">
            <Link to="/" onClick={closeSidebar} className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-8 h-8 rounded-lg bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                OM
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-600 border-2 border-white" />
              </div>
              <span className="font-display font-bold text-sm text-neutral-950 truncate">
                Om Coaching Center
              </span>
            </Link>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeSidebar}
              className="p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 transition-colors cursor-pointer shrink-0"
            >
              <LuX className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Links */}
          <nav className="p-4 space-y-1 overflow-y-auto">
            <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
              Navigation
            </div>

            <Link
              to="/"
              onClick={closeSidebar}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                pathname === '/'
                  ? 'bg-neutral-950 text-white'
                  : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950'
              }`}
            >
              Home
            </Link>

            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={closeSidebar}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer CTA */}
        <div className="p-4 border-t border-neutral-100 space-y-2 shrink-0">
          <button
            type="button"
            className="w-full sm:hidden py-2.5 rounded-full border border-neutral-200 text-xs font-medium text-neutral-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LuDownload className="w-3.5 h-3.5" /> Export CSV
          </button>
          <Link
            to="/contact-us"
            onClick={closeSidebar}
            className="w-full bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-medium py-3 rounded-full transition-colors inline-flex items-center justify-center gap-1.5"
          >
            Enquire Now <LuArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </>
  );
};

export default EnquireHeader;
