
import { useState } from "react";
import {
  MdAdd,
  MdArrowUpward,
  MdCameraAlt,
  MdClose,
  MdDownload,
  MdGroups,
  MdPayments,
  MdSchool,
  MdSearch,
} from "react-icons/md";

const initialStudents = [
  {
    id: "STU-2601",
    name: "Aarav Sharma",
    initials: "AS",
    className: "Class 10",
    batch: "Morning batch",
    guardian: "Rajesh Sharma",
    attendance: 96,
    fees: "Paid",
    status: "Active",
    avatar: "bg-orange-100 text-orange-700",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "STU-2602",
    name: "Priya Kumari",
    initials: "PK",
    className: "Class 12",
    batch: "Evening batch",
    guardian: "Sunita Kumari",
    attendance: 88,
    fees: "Paid",
    status: "Active",
    avatar: "bg-violet-100 text-violet-700",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "STU-2603",
    name: "Rahul Kumar",
    initials: "RK",
    className: "Class 9",
    batch: "Morning batch",
    guardian: "Manoj Kumar",
    attendance: 72,
    fees: "Due",
    status: "Active",
    avatar: "bg-blue-100 text-blue-700",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "STU-2604",
    name: "Ananya Singh",
    initials: "AS",
    className: "Class 11",
    batch: "Afternoon batch",
    guardian: "Vikram Singh",
    attendance: 93,
    fees: "Paid",
    status: "Active",
    avatar: "bg-emerald-100 text-emerald-700",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "STU-2605",
    name: "Kabir Mehta",
    initials: "KM",
    className: "Class 10",
    batch: "Evening batch",
    guardian: "Nisha Mehta",
    attendance: 81,
    fees: "Due",
    status: "Active",
    avatar: "bg-amber-100 text-amber-700",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "STU-2606",
    name: "Sana Khan",
    initials: "SK",
    className: "Class 9",
    batch: "Afternoon batch",
    guardian: "Imran Khan",
    attendance: 78,
    fees: "Paid",
    status: "Inactive",
    avatar: "bg-pink-100 text-pink-700",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
  },
];

const Students = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("All classes");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [studentForm, setStudentForm] = useState({
    name: "",
    className: "",
    batch: "",
    guardian: "",
    attendance: "",
    fees: "Paid",
    status: "Active",
    image: "",
  });
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const classNames = [...new Set(students.map((student) => student.className))].sort();
  const activeStudents = students.filter((student) => student.status === "Active");
  const dueCount = students.filter((student) => student.fees === "Due").length;
  const averageAttendance = activeStudents.length
    ? Math.round(
        activeStudents.reduce((total, student) => total + student.attendance, 0) /
          activeStudents.length
      )
    : 0;
  const enrollmentByClass = classNames.map((className) => ({
    className,
    count: students.filter((student) => student.className === className).length,
  }));
  const maxClassEnrollment = Math.max(
    1,
    ...enrollmentByClass.map((item) => item.count)
  );

  const updateStudentForm = (event) => {
    const { name, value } = event.target;
    setStudentForm((current) => ({ ...current, [name]: value }));
  };

  const submitStudent = (event) => {
    event.preventEventDefault();
    const initials = studentForm.name
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
    if (!initials) return;

    setStudents((current) => [
      {
        ...studentForm,
        id: `STU-${Date.now().toString().slice(-4)}`,
        name: studentForm.name.trim(),
        initials,
        className: studentForm.className,
        attendance: Number(studentForm.attendance),
        avatar: "bg-orange-100 text-orange-700",
      },
      ...current,
    ]);
    setStudentForm({
      name: "",
      className: "",
      batch: "",
      guardian: "",
      attendance: "",
      fees: "Paid",
      status: "Active",
      image: "",
    });
    setShowEntryForm(false);
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch = [
      student.name,
      student.id,
      student.className,
      student.batch,
      student.guardian,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));
    const matchesClass =
      selectedClass === "All classes" || student.className === selectedClass;
    const matchesStatus =
      selectedStatus === "All statuses" || student.status === selectedStatus;

    return matchesSearch && matchesClass && matchesStatus;
  });

  const summaryCards = [
    {
      label: "Total students",
      value: students.length,
      note: "Across all classes",
      icon: <MdGroups />,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Active students",
      value: activeStudents.length,
      note: "Currently enrolled",
      icon: <MdSchool />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Fee dues",
      value: dueCount,
      note: "Needs follow-up",
      icon: <MdPayments />,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Avg. attendance",
      value: `${averageAttendance}%`,
      note: "For active students",
      icon: <MdArrowUpward />,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Academic Management / Students
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Students
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Manage enrollments, attendance, and fee status.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <MdDownload className="text-lg" />
              Export
            </button>
            <button
              type="button"
              onClick={() => setShowEntryForm(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
            >
              <MdAdd className="text-lg" />
              Add student
            </button>
          </div>
        </header>

        <section
          aria-label="Student summary"
          className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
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

        <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 lg:col-span-2">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Enrollment by class</h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Current student distribution
                </p>
              </div>
              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
                {students.length} total
              </span>
            </div>
            <div className="space-y-4">
              {enrollmentByClass.map(({ className, count }) => (
                <div key={className} className="grid grid-cols-[5rem_1fr_2rem] items-center gap-3">
                  <span className="text-xs font-medium text-neutral-600">{className}</span>
                  <div className="h-2.5 overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-orange-500"
                      style={{ width: `${(count / maxClassEnrollment) * 100}%` }}
                    />
                  </div>
                  <span className="text-right text-xs font-semibold text-neutral-700">{count}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl bg-neutral-950 p-5 text-white sm:p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-400">
                Attendance snapshot
              </p>
              <p className="mt-4 font-['Outfit'] text-4xl font-bold">{averageAttendance}%</p>
              <p className="mt-2 text-sm text-neutral-400">
                Average attendance across active students
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-xs text-neutral-400">Attendance target</p>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span>80% minimum</span>
                <span className="font-semibold text-emerald-400">
                  {averageAttendance >= 80 ? "On track" : "Needs attention"}
                </span>
              </div>
            </div>
          </article>
        </section>

        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="flex flex-col gap-4 border-b border-neutral-100 px-5 py-5 sm:px-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Student directory</h2>
                <p className="mt-1 text-xs text-neutral-500">
                  Showing {filteredStudents.length} of {students.length} students
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto_auto]">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search name, ID, guardian..."
                  aria-label="Search students"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                />
              </label>
              <select
                value={selectedClass}
                onChange={(event) => setSelectedClass(event.target.value)}
                aria-label="Filter by class"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All classes</option>
                {classNames.map((className) => (
                  <option key={className}>{className}</option>
                ))}
              </select>
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                aria-label="Filter by enrollment status"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="bg-neutral-50/80 text-[10px] uppercase tracking-wider text-neutral-400">
                  <th className="px-6 py-4 font-semibold">Student</th>
                  <th className="px-4 py-4 font-semibold">Class &amp; batch</th>
                  <th className="px-4 py-4 font-semibold">Guardian</th>
                  <th className="px-4 py-4 font-semibold">Attendance</th>
                  <th className="px-4 py-4 font-semibold">Fees</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="transition-colors hover:bg-neutral-50/70">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {student.image ? (
                          <img
                            src={student.image}
                            alt={student.name}
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${student.avatar}`}>
                            {student.initials}
                          </span>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">{student.name}</p>
                          <p className="mt-1 text-xs text-neutral-500">{student.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-neutral-700">{student.className}</p>
                      <p className="mt-1 text-xs text-neutral-500">{student.batch}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-neutral-600">{student.guardian}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-neutral-700">{student.attendance}%</span>
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          student.attendance >= 80 ? "bg-emerald-500" : "bg-amber-500"
                        }`} />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        student.fees === "Paid"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}>
                        {student.fees}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        student.status === "Active"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-neutral-100 text-neutral-600"
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-sm text-neutral-500">
                      No students match your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {showEntryForm && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-entry-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  New student
                </p>
                <h2 id="student-entry-title" className="mt-1 font-['Outfit'] text-xl font-semibold">
                  Add student
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEntryForm(false)}
                aria-label="Close student form"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={submitStudent} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Full name</span>
                  <input
                    name="name"
                    value={studentForm.name}
                    onChange={updateStudentForm}
                    required
                    autoFocus
                    placeholder="Enter student name"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Class</span>
                  <select
                    name="className"
                    value={studentForm.className}
                    onChange={updateStudentForm}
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
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Batch</span>
                  <select
                    name="batch"
                    value={studentForm.batch}
                    onChange={updateStudentForm}
                    required
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option value="">Select batch</option>
                    <option>Morning batch</option>
                    <option>Afternoon batch</option>
                    <option>Evening batch</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Guardian name</span>
                  <input
                    name="guardian"
                    value={studentForm.guardian}
                    onChange={updateStudentForm}
                    required
                    placeholder="Enter guardian name"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Attendance (%)</span>
                  <input
                    name="attendance"
                    type="number"
                    min="0"
                    max="100"
                    value={studentForm.attendance}
                    onChange={updateStudentForm}
                    required
                    placeholder="e.g. 90"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Fee status</span>
                  <select
                    name="fees"
                    value={studentForm.fees}
                    onChange={updateStudentForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>Paid</option>
                    <option>Due</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Enrollment status</span>
                  <select
                    name="status"
                    value={studentForm.status}
                    onChange={updateStudentForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Student image</span>
                  <span className="flex items-center gap-3 rounded-xl border border-dashed border-neutral-300 px-4 py-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                      <MdCameraAlt />
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                          setStudentForm((current) => ({
                            ...current,
                            image: URL.createObjectURL(file),
                          }));
                        }
                      }}
                      className="w-full text-sm text-neutral-500 file:mr-3 file:rounded-lg file:border-0 file:bg-neutral-100 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-neutral-700"
                    />
                  </span>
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
                  Add student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Students;