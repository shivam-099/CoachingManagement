import { LuGraduationCap, LuX } from 'react-icons/lu'
import { Side } from '../data/sidebar'

const Sidebar = ({ isOpen, onClose }) => {
    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-neutral-950/50 backdrop-blur-[2px] md:hidden"
                />
            )}
            <aside className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 max-w-[85vw] shrink-0 flex-col border-r border-neutral-800 bg-neutral-950 px-4 py-6 text-neutral-100 shadow-2xl transition-transform duration-300 md:sticky md:top-0 md:translate-x-0 md:shadow-none ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
                }`}>
                <div className="mb-10 flex min-h-11 items-center justify-between gap-3 px-2">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-neutral-950">
                            <LuGraduationCap size={21} />
                        </div>
                        <div className="min-w-0">
                            <p className="truncate font-display text-sm font-bold tracking-tight">Om Coaching</p>
                            <p className="mt-0.5 text-[9px] font-bold tracking-[0.16em] text-neutral-500">TEACHER PORTAL</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        aria-label="Close sidebar"
                        onClick={onClose}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white md:hidden"
                    >
                        <LuX size={18} />
                    </button>
                </div>

                <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.14em] text-neutral-500">WORKSPACE</p>

                <nav aria-label="Teacher navigation" className="grid gap-1.5">
                    {Side.map(({ name, icon: Icon, active }) => (
                        <button
                            type="button"
                            key={name}
                            onClick={onClose}
                            className={`relative flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-[13px] font-medium ${active
                                    ? 'bg-neutral-800 text-white'
                                    : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                                }`}
                        >
                            <Icon
                                size={17}
                                className={active ? 'text-orange-500' : ''}
                            />
                            <span>{name}</span>
                            {active && (
                                <span className="absolute inset-y-2.5 right-0 w-[3px] rounded-l-full bg-orange-600" />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto">
                    <div className="mt-3 flex items-center gap-2.5 border-t border-neutral-800 px-2 pt-4">
                        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-100 text-[11px] font-bold text-orange-800">
                            TC
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-xs font-semibold">Teacher</p>
                            <p className="mt-0.5 truncate text-[10px] text-neutral-500">Faculty account</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}

export default Sidebar
