import { LuBell, LuFileText, LuMenu } from "react-icons/lu";


const DashHeader = ({ onOpenSidebar }) => {
  return (
    <div>
      <header className="flex flex-col gap-5 border-b border-neutral-200/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={onOpenSidebar}
            className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-neutral-200 bg-white text-neutral-700 shadow-sm md:hidden"
          >
            <LuMenu size={19} />
          </button>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">
              Today · Teacher overview
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Good morning, Teacher
            </h1>
            <p className="mt-1.5 text-sm text-neutral-500">
              Here&apos;s what&apos;s happening with your classes today.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm"
          >
            <LuBell size={17} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-orange-600" />
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-neutral-950 px-4 text-xs font-semibold text-white shadow-sm"
          >
            <LuFileText size={15} />
            Create assignment
          </button>
        </div>
      </header>
    </div>
  )
}

export default DashHeader;
