import {
  MdDashboard,
  MdGroups,
  MdSchool,
  MdAssignment,
  MdCampaign,
  MdPayments,
  MdPerson,
  MdMenuBook,
  MdEmojiEvents,
  MdLayers,
  MdForum,
  MdLogout,
  MdChevronRight,
  MdKeyboardArrowDown,
  MdMoreVert,
  MdClose,
} from "react-icons/md";
import { useState } from "react";
import { Link, NavLink } from "react-router";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        { name: "Dashboard", icon: <MdDashboard />, to: "/Admin/dashboard" },
      ],
    },
    {
      title: "ACADEMIC MANAGEMENT",
      items: [
        { name: "Teachers", icon: <MdSchool />, to: "/Admin/teacher" },
        { name: "Students", icon: <MdGroups />, to: "/Admin/student" },
        { name: "Classes", icon: <MdMenuBook />, to: "/Admin/classes" },
        { name: "Batches", icon: <MdLayers />, to: "/Admin/batches" },
        { name: "Assignments", icon: <MdAssignment />, to: "/Admin/assignments" },
        { name: "Results", icon: <MdEmojiEvents />, to: "/Admin/results" },
      ],
    },
    {
      title: "COMMUNICATION",
      items: [
        { name: "Notices", icon: <MdCampaign />, to: "/Admin/notices" },
        { name: "Group Discussion", icon: <MdForum />, to: "/Admin/group-discussion" },
      ],
    },
    {
      title: "ADMINISTRATION",
      items: [
        { name: "Fees", icon: <MdPayments />, to: "/Admin/fees" },
        { name: "Profile", icon: <MdPerson />, to: "/Admin/profile" },
      ],
    },
  ];

  const renderItemContent = (item, active) => (
    <>
      <div className="flex items-center gap-3">
        <span className={`text-[18px] ${
          active
            ? "text-white"
            : "text-neutral-500 group-hover:text-orange-400"
        }`}>
          {item.icon}
        </span>
        <span>{item.name}</span>
      </div>

      {active && <MdChevronRight className="text-lg" />}
    </>
  );

  const itemClassName = (active) => `flex items-center justify-between px-3 py-[11px] rounded-lg text-[12px] font-medium transition-all duration-200 group ${
    active
      ? "bg-orange-600 text-white shadow-lg shadow-orange-950/30"
      : "text-neutral-400 hover:bg-white/[0.06] hover:text-white"
  }`;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open admin menu"
        aria-expanded={isOpen}
        className="fixed left-3 top-3 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-xl text-white shadow-lg lg:hidden"
      >
        <MdMoreVert />
      </button>

      {isOpen && (
        <button
          type="button"
          aria-label="Close admin menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        aria-label="Admin sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] shrink-0 flex-col border-r border-white/10 bg-[#111111] text-white transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close admin menu"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <MdClose />
        </button>

        {/* BRAND HEADER */}
      <div className="h-[82px] px-6 flex items-center border-b border-white/10 shrink-0">
        <Link to="/" className="flex items-center gap-3">

          <div className="relative w-10 h-10 rounded-xl bg-white text-neutral-950 font-['Outfit'] font-bold text-sm flex items-center justify-center tracking-wide">
            OM
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-orange-600 border-2 border-[#111111]" />
          </div>

          <div>
            <h2 className="font-['Outfit'] font-bold text-[15px] tracking-tight">
              Om Coaching Center
            </h2>
            <p className="text-[9px] text-neutral-500 font-semibold tracking-[2px] uppercase mt-0.5">
              Academic Institute
            </p>
          </div>

        </Link>
      </div>

      {/* SESSION CARD */}
      <div className="px-4 pt-5 pb-2 shrink-0">
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3">

          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold tracking-[1.8px] text-neutral-500 uppercase">
              Workspace
            </span>

            <span className="flex items-center gap-1.5 text-[9px] text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              Active
            </span>
          </div>

          <p className="text-xs font-semibold text-neutral-200 mt-2">
            Academic Session 2026–27
          </p>

        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-6">

        {menuGroups.map((group) => (
          <div key={group.title}>

            <p className="text-[9px] font-bold tracking-[2px] text-neutral-500 px-3 mb-3">
              {group.title}
            </p>

            <div className="space-y-1">

              {group.items.map((item) => (
                item.to ? (
                  <NavLink
                    to={item.to}
                    end
                    key={item.name}
                    className={({ isActive }) => itemClassName(isActive)}
                    onClick={() => setIsOpen(false)}
                  >
                    {({ isActive }) => renderItemContent(item, isActive)}
                  </NavLink>
                ) : (
                  <a
                    href="#"
                    key={item.name}
                    className={itemClassName(false)}
                  >
                    {renderItemContent(item, false)}
                  </a>
                )
              ))}

            </div>
          </div>
        ))}

      </nav>

      {/* BOTTOM PROFILE */}
      <div className="p-4 border-t border-white/10 shrink-0">

        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/[0.05] transition-colors cursor-pointer">

          <div className="w-9 h-9 rounded-full bg-orange-600 flex items-center justify-center font-bold text-sm font-['Outfit']">
            O
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white">
              Administrator
            </p>
            <p className="text-[10px] text-neutral-500 mt-0.5">
              Super Admin
            </p>
          </div>

          <MdKeyboardArrowDown className="text-neutral-500 text-lg" />

        </div>

        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 mt-2 rounded-lg text-xs font-medium text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <MdLogout className="text-lg" />
          Sign Out
        </a>

      </div>

      </aside>
    </>
  );
};

export default Sidebar;
