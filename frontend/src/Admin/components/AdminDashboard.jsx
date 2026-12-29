import {
  MdGroups,
  MdSchool,
  MdMenuBook,
  MdPayments,
  MdArrowUpward,
  MdArrowForward,
  MdMoreHoriz,
  MdCalendarToday,
  MdOutlineNotificationsActive,
  MdTrendingUp,
  MdPersonAddAlt1,
  MdArrowDownward,
  MdCampaign,
  MdAssignment
} from "react-icons/md";

const AdminDashboard = () => {

  const stats = [
    {
      title: "Total Students",
      value: "1,248",
      change: "+12.5%",
      description: "from last month",
      icon: <MdGroups />,
      positive: true,
    },
    {
      title: "Total Teachers",
      value: "32",
      change: "+4.2%",
      description: "from last month",
      icon: <MdSchool />,
      positive: true,
    },
    {
      title: "Active Classes",
      value: "18",
      change: "+2 new",
      description: "this academic session",
      icon: <MdMenuBook />,
      positive: true,
    },
    {
      title: "Total Revenue",
      value: "₹4,85,000",
      change: "+8.4%",
      description: "from last month",
      icon: <MdPayments />,
      positive: true,
    },
  ];

  const admissions = [
    {
      name: "Aarav Sharma",
      initials: "AS",
      class: "Class 10",
      batch: "Morning Batch",
      date: "28 Dec, 2026",
      status: "Confirmed",
    },
    {
      name: "Priya Kumari",
      initials: "PK",
      class: "Class 12",
      batch: "Evening Batch",
      date: "27 Dec, 2026",
      status: "Confirmed",
    },
    {
      name: "Rahul Kumar",
      initials: "RK",
      class: "Class 9",
      batch: "Morning Batch",
      date: "26 Dec, 2026",
      status: "Pending",
    },
    {
      name: "Ananya Singh",
      initials: "AS",
      class: "Class 11",
      batch: "Afternoon Batch",
      date: "25 Dec, 2026",
      status: "Confirmed",
    },
  ];

  const notices = [
    {
      title: "Winter Vacation Notice",
      category: "General Notice",
      date: "29 Dec, 2026",
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Upcoming Mathematics Test",
      category: "Examination",
      date: "30 Dec, 2026",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Monthly Fee Reminder",
      category: "Fee Notice",
      date: "02 Jan, 2027",
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  const activities = [
    {
      title: "New student admission",
      detail: "Aarav Sharma joined Class 10",
      time: "10 minutes ago",
    },
    {
      title: "Fee payment received",
      detail: "₹5,000 received from Priya Kumari",
      time: "1 hour ago",
    },
    {
      title: "New assignment uploaded",
      detail: "Mathematics - Class 12",
      time: "3 hours ago",
    },
  ];

  return (
    <main className="min-w-0 w-full bg-[#fafafa] text-neutral-950">

      {/* PAGE CONTENT */}
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">

        {/* PAGE HEADING */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-9">

          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Administration / Overview
            </div>

            <h1 className="font-['Outfit'] text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
              Dashboard Overview
            </h1>

            <p className="text-sm text-neutral-500">
              Welcome back, Administrator. Here's what's happening today.
            </p>
          </div>

          <div className="flex items-center gap-2 border border-neutral-200 bg-white rounded-xl px-4 py-3 text-sm text-neutral-600 shadow-sm">
            <MdCalendarToday className="text-orange-600 text-lg" />
            December 29, 2026
          </div>

        </div>


        {/* STATISTICS */}
        <section className="mb-10">

          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                At a glance
              </p>
              <h2 className="font-['Outfit'] text-xl font-semibold mt-1">
                Institute Statistics
              </h2>
            </div>

            <button className="text-xs font-semibold text-orange-600 hover:text-orange-700">
              View Reports <MdArrowForward className="inline text-base" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-neutral-200/90 rounded-2xl p-5 hover:border-orange-200 transition-colors"
              >

                <div className="flex items-center justify-between">

                  <p className="text-xs font-medium text-neutral-500">
                    {item.title}
                  </p>

                  <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-xl">
                    {item.icon}
                  </div>

                </div>

                <h3 className="font-['Outfit'] text-2xl sm:text-3xl font-bold tracking-tight mt-4">
                  {item.value}
                </h3>

                <div className="flex items-center gap-1.5 mt-3">
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
                    <MdArrowUpward />
                    {item.change}
                  </span>

                  <span className="text-[10px] text-neutral-400">
                    {item.description}
                  </span>
                </div>

              </div>
            ))}

          </div>
        </section>


        {/* MAIN GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

          {/* RECENT ADMISSIONS */}
          <section className="xl:col-span-2 bg-white border border-neutral-200/90 rounded-2xl overflow-hidden">

            <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-neutral-100">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  Student Management
                </p>
                <h2 className="font-['Outfit'] text-xl font-semibold mt-1">
                  Recent Admissions
                </h2>
              </div>

              <button className="text-xs font-semibold text-neutral-500 hover:text-orange-600">
                View All <MdArrowForward className="inline text-base" />
              </button>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[600px]">

                <thead>
                  <tr className="bg-neutral-50/80 text-[10px] uppercase tracking-wider text-neutral-400">
                    <th className="px-6 py-4 font-semibold">Student</th>
                    <th className="px-4 py-4 font-semibold">Class</th>
                    <th className="px-4 py-4 font-semibold">Admission Date</th>
                    <th className="px-4 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-neutral-100">

                  {admissions.map((student) => (
                    <tr key={student.name} className="hover:bg-neutral-50/70 transition-colors">

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[10px] font-bold text-neutral-700">
                            {student.initials}
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-neutral-900">
                              {student.name}
                            </p>
                            <p className="text-[10px] text-neutral-400 mt-0.5">
                              {student.batch}
                            </p>
                          </div>

                        </div>
                      </td>

                      <td className="px-4 py-4 text-xs text-neutral-600">
                        {student.class}
                      </td>

                      <td className="px-4 py-4 text-xs text-neutral-500">
                        {student.date}
                      </td>

                      <td className="px-4 py-4">
                        <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                          student.status === "Confirmed"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-orange-50 text-orange-700"
                        }`}>
                          {student.status}
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

            <div className="px-6 py-4 border-t border-neutral-100 flex items-center justify-between">
              <p className="text-[11px] text-neutral-400">
                Showing 4 recent admissions
              </p>

              <button className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                Manage Students
              </button>
            </div>

          </section>


          {/* NOTICES */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl overflow-hidden">

            <div className="px-5 py-5 border-b border-neutral-100 flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  Stay Updated
                </p>
                <h2 className="font-['Outfit'] text-xl font-semibold mt-1">
                  Recent Notices
                </h2>
              </div>

              <MdOutlineNotificationsActive className="text-xl text-neutral-400" />

            </div>

            <div className="p-5 space-y-5">

              {notices.map((notice) => (
                <div key={notice.title} className="flex gap-3">

                  <div className="w-9 h-9 shrink-0 rounded-xl bg-neutral-50 flex items-center justify-center text-orange-600">
                    <MdCampaign className="text-lg" />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-xs font-semibold text-neutral-900 leading-relaxed">
                      {notice.title}
                    </h3>

                    <div className="flex items-center flex-wrap gap-2 mt-2">

                      <span className={`text-[9px] font-semibold px-2 py-1 rounded-md ${notice.color}`}>
                        {notice.category}
                      </span>

                      <span className="text-[9px] text-neutral-400">
                        {notice.date}
                      </span>

                    </div>

                  </div>

                </div>
              ))}

            </div>

            <div className="px-5 py-4 border-t border-neutral-100">
              <button className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                View All Notices <MdArrowForward className="inline" />
              </button>
            </div>

          </section>

        </div>


        {/* BOTTOM GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* RECENT ACTIVITIES */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6">

            <div className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                Institute Updates
              </p>

              <h2 className="font-['Outfit'] text-xl font-semibold mt-1">
                Recent Activities
              </h2>
            </div>

            <div className="space-y-6">

              {activities.map((activity, index) => (
                <div key={activity.title} className="flex gap-4">

                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center">
                      {index === 0 ? (
                        <MdPersonAddAlt1 />
                      ) : index === 1 ? (
                        <MdPayments />
                      ) : (
                        <MdAssignment />
                      )}
                    </div>

                    {index !== activities.length - 1 && (
                      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-6 bg-neutral-200" />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xs font-semibold text-neutral-900">
                      {activity.title}
                    </h3>

                    <p className="text-xs text-neutral-500 mt-1">
                      {activity.detail}
                    </p>

                    <p className="text-[10px] text-neutral-400 mt-2">
                      {activity.time}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </section>


          {/* QUICK ACTIONS */}
          <section className="bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-6">

            <div className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                Get Things Done
              </p>

              <h2 className="font-['Outfit'] text-xl font-semibold mt-1">
                Quick Actions
              </h2>

              <p className="text-xs text-neutral-500 mt-1">
                Frequently used administrative tasks.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">

              {[
                { title: "Add Student", icon: <MdPersonAddAlt1 /> },
                { title: "Add Teacher", icon: <MdSchool /> },
                { title: "Create Notice", icon: <MdCampaign /> },
                { title: "Collect Fees", icon: <MdPayments /> },
              ].map((action) => (
                <button
                  key={action.title}
                  className="flex flex-col items-start gap-4 p-4 rounded-xl border border-neutral-200 hover:border-orange-300 hover:bg-orange-50/40 transition-all group"
                >

                  <span className="text-2xl text-neutral-500 group-hover:text-orange-600 transition-colors">
                    {action.icon}
                  </span>

                  <span className="text-xs font-semibold text-neutral-800">
                    {action.title}
                  </span>

                </button>
              ))}

            </div>

          </section>

        </div>

        {/* FOOTER */}
        <div className="mt-10 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-2">

          <p className="text-[10px] text-neutral-400">
            © 2026 Om Coaching Center. All rights reserved.
          </p>

          <p className="text-[10px] text-neutral-400">
            Academic Management System
          </p>

        </div>

      </div>

    </main>
  );
};

export default AdminDashboard;