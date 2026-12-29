import { Link, useLocation } from 'react-router'
import { LuArrowUpRight, LuX } from 'react-icons/lu'
import { Side } from '../data/sidebar'

const Sidebar = ({ isOpen, onClose }) => {
  const { pathname } = useLocation()

  const isRouteActive = (item) => {
    if (pathname === item.to) {
      if (item.to === '/teacher/assignments') {
        return item.name === 'Assignments'
      }
      return true
    }
    return false
  }

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-neutral-950/20 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        aria-label="Teacher navigation"
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 max-w-[85vw] shrink-0 flex-col border-r border-neutral-200/70 bg-white text-neutral-900 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.12)] transition-transform duration-300 md:sticky md:top-0 md:z-auto md:translate-x-0 md:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand header — mirrors Website Header.jsx / EnquireHeader.jsx */}
        <div className="flex h-18 shrink-0 items-center justify-between gap-3 border-b border-neutral-200/70 px-5">
          <Link to="/teacher/dashboard" onClick={onClose} className="group flex min-w-0 items-center gap-3">
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-950 font-display text-sm font-bold tracking-wide text-white">
              OM
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-orange-600" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold leading-none tracking-tight text-neutral-950">
                Om Coaching Center
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                Teacher Portal
              </p>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950 md:hidden"
          >
            <LuX className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation list — mirrors Website EnquireTable.jsx selected row & clean hairlines */}
        <div className="flex min-h-0 flex-1 flex-col pt-6">
          <p className="mb-3 px-5 text-[11px] font-semibold uppercase tracking-widest text-orange-600">
            Workspace
          </p>

          <nav className="min-h-0 flex-1 divide-y divide-neutral-100 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {Side.map((item) => {
              const Icon = item.icon
              const active = isRouteActive(item)
              return (
                <Link
                  key={item.name}
                  to={item.to}
                  onClick={onClose}
                  className={`group flex items-center gap-3 border-l-2 px-5 py-3 text-sm transition-colors ${
                    active
                      ? 'border-l-orange-600 bg-neutral-50 font-semibold text-neutral-950'
                      : 'border-l-transparent bg-white font-medium text-neutral-600 hover:bg-neutral-50/60 hover:text-neutral-950'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      active ? 'text-orange-600' : 'text-neutral-400 group-hover:text-neutral-900'
                    }`}
                  />
                  <span className="truncate">{item.name}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Footer — mirrors Website EnquireDetail.jsx identity & EnquireHeader.jsx link */}
        <div className="shrink-0 space-y-4 border-t border-neutral-200/70 bg-white px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 font-display text-xs font-bold text-neutral-900">
              TC
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-neutral-950">Teacher</p>
              <p className="flex items-center gap-1.5 truncate text-xs text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
                Faculty account
              </p>
            </div>
          </div>

          <Link
            to="/"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950"
          >
            View Site <LuArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
