import { LuMenu, LuUsers } from 'react-icons/lu'

const StuHeader = ({ onOpenSidebar }) => {
    return (
        <div>
            <header className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div className="flex items-start gap-3">
                    <button
                        type="button"
                        aria-label="Open navigation menu"
                        onClick={onOpenSidebar}
                        className="mt-1 inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 md:hidden"
                    >
                        <LuMenu className="h-5 w-5" />
                    </button>
                    <div className="space-y-3">
                        <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                            Teacher workspace · Students
                        </div>
                        <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-[2.75rem]">
                            Your <span className="text-orange-600">students.</span>
                        </h1>
                        <p className="max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                            Keep track of your students, their attendance, and how they&apos;re progressing.
                        </p>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default StuHeader
