import { useState } from "react";
import {
  MdAssignment,
  MdAdd,
  MdCalendarToday,
  MdCheckCircle,
  MdChevronRight,
  MdClose,
  MdGroups,
  MdSearch,
  MdSchedule,
  MdSubject,
} from "react-icons/md";

const initialAssignments = [
  {
    title: "Quadratic Equations Practice",
    subject: "Mathematics",
    className: "Class 10",
    batch: "Morning Batch",
    dueDate: "31 Dec, 2026",
    dueTime: "11:59 PM",
    submitted: 34,
    total: 42,
    status: "Active",
    accent: "bg-orange-50 text-orange-700",
  },
  {
    title: "Newton's Laws Worksheet",
    subject: "Physics",
    className: "Class 11",
    batch: "Afternoon Batch",
    dueDate: "02 Jan, 2027",
    dueTime: "5:00 PM",
    submitted: 19,
    total: 31,
    status: "Active",
    accent: "bg-blue-50 text-blue-700",
  },
  {
    title: "Organic Chemistry Notes",
    subject: "Chemistry",
    className: "Class 12",
    batch: "Evening Batch",
    dueDate: "28 Dec, 2026",
    dueTime: "11:59 PM",
    submitted: 36,
    total: 36,
    status: "Completed",
    accent: "bg-violet-50 text-violet-700",
  },
  {
    title: "Reading Comprehension",
    subject: "English",
    className: "Class 9",
    batch: "Morning Batch",
    dueDate: "04 Jan, 2027",
    dueTime: "9:00 AM",
    submitted: 11,
    total: 38,
    status: "Draft",
    accent: "bg-emerald-50 text-emerald-700",
  },
];

const Assignment = () => {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({
    title: "",
    subject: "",
    className: "",
    batch: "",
    dueDate: "",
    dueTime: "",
    total: "",
    status: "Draft",
  });
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const activeCount = assignments.filter((item) => item.status === "Active").length;
  const completedCount = assignments.filter((item) => item.status === "Completed").length;
  const totalSubmissions = assignments.reduce((total, item) => total + item.submitted, 0);
  const totalExpected = assignments.reduce((total, item) => total + item.total, 0);
  const submissionRate = Math.round((totalSubmissions / totalExpected) * 100);

  const updateAssignmentForm = (event) => {
    const { name, value } = event.target;
    setAssignmentForm((current) => ({ ...current, [name]: value }));
  };

  const submitAssignment = (event) => {
    event.preventEventDefault();
    const total = Number(assignmentForm.total);
    if (
      !assignmentForm.title.trim() ||
      !assignmentForm.subject.trim() ||
      !assignmentForm.className.trim() ||
      !assignmentForm.batch.trim() ||
      total <= 0
    ) return;

    const dueDate = new Date(`${assignmentForm.dueDate}T00:00:00`).toLocaleDateString(
      "en-IN",
      { day: "2-digit", month: "short", year: "numeric" }
    );
    const dueTime = new Date(`2000-01-01T${assignmentForm.dueTime}`).toLocaleTimeString(
      "en-IN",
      { hour: "numeric", minute: "2-digit" }
    );

    setAssignments((current) => [
      {
        title: assignmentForm.title.trim(),
        subject: assignmentForm.subject.trim(),
        className: assignmentForm.className.trim(),
        batch: assignmentForm.batch.trim(),
        dueDate,
        dueTime,
        submitted: 0,
        total,
        status: assignmentForm.status,
        accent: "bg-orange-50 text-orange-700",
      },
      ...current,
    ]);
    setAssignmentForm({
      title: "",
      subject: "",
      className: "",
      batch: "",
      dueDate: "",
      dueTime: "",
      total: "",
      status: "Draft",
    });
    setShowEntryForm(false);
  };

  const filteredAssignments = assignments.filter((item) => {
    const matchesStatus =
      selectedStatus === "All statuses" || item.status === selectedStatus;
    const matchesSearch = [
      item.title,
      item.subject,
      item.className,
      item.batch,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));

    return matchesStatus && matchesSearch;
  });

  const summaryCards = [
    {
      label: "Total assignments",
      value: assignments.length,
      note: "Published and drafted",
      icon: <MdAssignment />,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Active",
      value: activeCount,
      note: "Awaiting submissions",
      icon: <MdSchedule />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Completed",
      value: completedCount,
      note: "Fully submitted",
      icon: <MdCheckCircle />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Submission rate",
      value: `${submissionRate}%`,
      note: "Across all assignments",
      icon: <MdGroups />,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Academic Management / Assignments
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Assignments
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Create, track, and review student assignments.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEntryForm(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 sm:self-auto"
          >
            <MdAdd className="text-lg" />
            Create assignment
          </button>
        </header>

        <section
          aria-label="Assignment summary"
          className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <div>
                <p className="text-sm text-neutral-500">{card.label}</p>
                <p className="mt-2 font-['Outfit'] text-2xl font-bold">{card.value}</p>
                <p className="mt-1 text-xs text-neutral-400">{card.note}</p>
              </div>
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${card.color}`}>
                {card.icon}
              </span>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="flex flex-col gap-4 border-b border-neutral-100 px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Assignment list</h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Showing {filteredAssignments.length} of {assignments.length} assignments
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto]">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search title, subject, class..."
                  aria-label="Search assignments"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                />
              </label>
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                aria-label="Filter by assignment status"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All statuses</option>
                <option>Active</option>
                <option>Completed</option>
                <option>Draft</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-neutral-50/80 text-[10px] uppercase tracking-wider text-neutral-400">
                  <th className="px-6 py-4 font-semibold">Assignment</th>
                  <th className="px-4 py-4 font-semibold">Class &amp; batch</th>
                  <th className="px-4 py-4 font-semibold">Due date</th>
                  <th className="px-4 py-4 font-semibold">Submissions</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">
                    <span className="sr-only">Open assignment</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredAssignments.map((item) => {
                  const submissionPercentage = Math.round((item.submitted / item.total) * 100);

                  return (
                    <tr key={item.title} className="transition-colors hover:bg-neutral-50/70">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${item.accent}`}>
                            <MdSubject aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-neutral-900">{item.title}</p>
                            <p className="mt-1 text-xs text-neutral-500">{item.subject}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm font-medium text-neutral-700">{item.className}</p>
                        <p className="mt-1 text-xs text-neutral-500">{item.batch}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm text-neutral-700">{item.dueDate}</p>
                        <p className="mt-1 text-xs text-neutral-500">{item.dueTime}</p>
                      </td>
                      <td className="min-w-40 px-4 py-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-neutral-700">
                            {item.submitted}/{item.total}
                          </span>
                          <span className="text-neutral-400">{submissionPercentage}%</span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-neutral-100">
                          <div
                            className="h-full rounded-full bg-orange-500"
                            style={{ width: `${submissionPercentage}%` }}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          item.status === "Active"
                            ? "bg-blue-50 text-blue-700"
                            : item.status === "Completed"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-neutral-100 text-neutral-600"
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          aria-label={`Open ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                        >
                          <MdChevronRight />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredAssignments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-sm text-neutral-500">
                      No assignments match your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Upcoming due dates</h2>
                <p className="mt-1 text-xs text-neutral-500">Assignments due soon</p>
              </div>
              <MdCalendarToday className="text-xl text-orange-600" aria-hidden="true" />
            </div>
            <div className="space-y-4">
              {assignments
                .filter((item) => item.status === "Active")
                .map((item) => (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                      <span className="text-sm font-bold">{item.dueDate.split(" ")[0]}</span>
                      <span className="text-[9px] font-semibold uppercase">
                        {item.dueDate.split(" ")[1].replace(",", "")}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-neutral-800">{item.title}</p>
                      <p className="mt-1 text-xs text-neutral-500">
                        {item.className} · {item.batch}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </article>

          <article className="rounded-2xl bg-neutral-950 p-5 text-white sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-400">
              Submission progress
            </p>
            <p className="mt-4 font-['Outfit'] text-4xl font-bold">{submissionRate}%</p>
            <p className="mt-2 text-sm text-neutral-400">
              {totalSubmissions} of {totalExpected} expected submissions received.
            </p>
            <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-orange-500"
                style={{ width: `${submissionRate}%` }}
              />
            </div>
            <p className="mt-4 text-xs text-neutral-500">
              Completion helps teachers plan the next lesson and review workload.
            </p>
          </article>
        </section>
      </div>

      {showEntryForm && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="assignment-entry-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  New assignment
                </p>
                <h2 id="assignment-entry-title" className="mt-1 font-['Outfit'] text-xl font-semibold">
                  Create assignment
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEntryForm(false)}
                aria-label="Close assignment form"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={submitAssignment} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Assignment title
                  </span>
                  <input
                    name="title"
                    value={assignmentForm.title}
                    onChange={updateAssignmentForm}
                    required
                    autoFocus
                    placeholder="Enter assignment title"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Subject
                  </span>
                  <input
                    name="subject"
                    value={assignmentForm.subject}
                    onChange={updateAssignmentForm}
                    required
                    placeholder="e.g. Mathematics"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Class
                  </span>
                  <select
                    name="className"
                    value={assignmentForm.className}
                    onChange={updateAssignmentForm}
                    required
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option value="">Select class</option>
                    {["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"].map((className) => (
                      <option key={className}>{className}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Batch
                  </span>
                  <select
                    name="batch"
                    value={assignmentForm.batch}
                    onChange={updateAssignmentForm}
                    required
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option value="">Select batch</option>
                    {["Morning Batch", "Afternoon Batch", "Evening Batch"].map((batch) => (
                      <option key={batch}>{batch}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Total students
                  </span>
                  <input
                    name="total"
                    type="number"
                    min="1"
                    value={assignmentForm.total}
                    onChange={updateAssignmentForm}
                    required
                    placeholder="Enter student count"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Due date
                  </span>
                  <input
                    name="dueDate"
                    type="date"
                    value={assignmentForm.dueDate}
                    onChange={updateAssignmentForm}
                    required
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Due time
                  </span>
                  <input
                    name="dueTime"
                    type="time"
                    value={assignmentForm.dueTime}
                    onChange={updateAssignmentForm}
                    required
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Status
                  </span>
                  <select
                    name="status"
                    value={assignmentForm.status}
                    onChange={updateAssignmentForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>Draft</option>
                    <option>Active</option>
                    <option>Completed</option>
                  </select>
                </label>
              </div>

              <div className="mt-6 flex justify-end gap-2 border-t border-neutral-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowEntryForm(false)}
                  className="rounded-xl border border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-600 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-700"
                >
                  Create assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Assignment