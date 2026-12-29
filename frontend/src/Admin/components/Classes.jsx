import { useState } from "react";
import {
  MdAdd,
  MdArrowForward,
  MdCalendarToday,
  MdClose,
  MdGroups,
  MdMenuBook,
  MdPerson,
  MdSearch,
  MdSchool,
} from "react-icons/md";

const initialClasses = [
  {
    name: "Class 9",
    teacher: "Neha Patel",
    students: 38,
    capacity: 45,
    batches: 2,
    room: "Room 03",
    schedule: "Mon, Wed, Fri · 8:00 AM",
    subjects: ["Mathematics", "Science", "English", "Social Studies"],
    status: "Active",
    accent: "bg-orange-50 text-orange-700",
  },
  {
    name: "Class 10",
    teacher: "Ananya Sharma",
    students: 42,
    capacity: 45,
    batches: 2,
    room: "Room 01",
    schedule: "Mon, Tue, Thu · 10:00 AM",
    subjects: ["Mathematics", "Physics", "Chemistry", "English"],
    status: "Active",
    accent: "bg-blue-50 text-blue-700",
  },
  {
    name: "Class 11",
    teacher: "Rahul Verma",
    students: 31,
    capacity: 40,
    batches: 1,
    room: "Room 04",
    schedule: "Tue, Thu, Sat · 1:00 PM",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
    status: "Active",
    accent: "bg-violet-50 text-violet-700",
  },
  {
    name: "Class 12",
    teacher: "Amit Kumar",
    students: 36,
    capacity: 40,
    batches: 2,
    room: "Room 02",
    schedule: "Mon, Wed, Fri · 3:00 PM",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
    status: "Active",
    accent: "bg-emerald-50 text-emerald-700",
  },
];

const initialSchedule = [
  { time: "08:00 AM", className: "Class 9", subject: "Mathematics", teacher: "Neha Patel" },
  { time: "10:00 AM", className: "Class 10", subject: "Physics", teacher: "Ananya Sharma" },
  { time: "01:00 PM", className: "Class 11", subject: "Chemistry", teacher: "Rahul Verma" },
  { time: "03:00 PM", className: "Class 12", subject: "Biology", teacher: "Amit Kumar" },
];

const Classes = () => {
  const [classes, setClasses] = useState(initialClasses);
  const [schedule, setSchedule] = useState(initialSchedule);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("All classes");
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [classForm, setClassForm] = useState({
    name: "",
    teacher: "",
    students: "",
    capacity: "",
    batches: "",
    room: "",
    schedule: "",
    subjects: "",
  });
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const totalStudents = classes.reduce((total, item) => total + item.students, 0);
  const totalBatches = classes.reduce((total, item) => total + item.batches, 0);
  const averageClassSize = classes.length
    ? Math.round(totalStudents / classes.length)
    : 0;
  const subjects = [...new Set(classes.flatMap((item) => item.subjects))];
  const subjectCoverage = subjects
    .map((subject) => ({
      subject,
      count: classes.filter((item) => item.subjects.includes(subject)).length,
    }))
    .sort((a, b) => b.count - a.count || a.subject.localeCompare(b.subject));
  const maxSubjectCoverage = Math.max(
    1,
    ...subjectCoverage.map((item) => item.count)
  );

  const updateClassForm = (event) => {
    const { name, value } = event.target;
    setClassForm((current) => ({ ...current, [name]: value }));
  };

  const submitClass = (event) => {
    event.preventEventDefault();
    const subjects = classForm.subjects
      .split(",")
      .map((subject) => subject.trim())
      .filter(Boolean);
    if (!subjects.length) return;

    const newClass = {
      name: classForm.name.trim(),
      teacher: classForm.teacher.trim(),
      students: Number(classForm.students),
      capacity: Number(classForm.capacity),
      batches: Number(classForm.batches),
      room: classForm.room.trim(),
      schedule: classForm.schedule.trim(),
      subjects,
      status: "Active",
      accent: "bg-orange-50 text-orange-700",
    };
    if (!newClass.name || !newClass.teacher || newClass.capacity <= 0) return;

    setClasses((current) => [newClass, ...current]);
    setSchedule((current) => [
      ...current,
      {
        time: classForm.schedule.split("·").pop()?.trim() || "To be scheduled",
        className: newClass.name,
        subject: subjects[0],
        teacher: newClass.teacher,
      },
    ]);
    setClassForm({
      name: "",
      teacher: "",
      students: "",
      capacity: "",
      batches: "",
      room: "",
      schedule: "",
      subjects: "",
    });
    setShowEntryForm(false);
  };

  const filteredClasses = classes.filter((item) => {
    const matchesSelectedClass =
      selectedClass === "All classes" || item.name === selectedClass;
    const matchesSearch = [
      item.name,
      item.teacher,
      item.room,
      ...item.subjects,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));

    return matchesSelectedClass && matchesSearch;
  });

  const summaryCards = [
    {
      label: "Active classes",
      value: classes.length,
      note: "Across grades 9–12",
      icon: <MdMenuBook />,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Enrolled students",
      value: totalStudents,
      note: "In all active classes",
      icon: <MdGroups />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Teaching batches",
      value: totalBatches,
      note: "Scheduled this term",
      icon: <MdCalendarToday />,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Average class size",
      value: averageClassSize,
      note: "Students per class",
      icon: <MdSchool />,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Academic Management / Classes
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Classes
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Organize class groups, teachers, and weekly schedules.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEntryForm(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 sm:self-auto"
          >
            <MdAdd className="text-lg" />
            Create class
          </button>
        </header>

        <section
          aria-label="Class summary"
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

        <section className="mb-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-['Outfit'] text-xl font-semibold">Class overview</h2>
              <p className="mt-1 text-sm text-neutral-500">
                Explore enrollment and staffing for each grade.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search classes or teachers"
                  aria-label="Search classes"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400 sm:w-52"
                />
              </label>
              <select
                value={selectedClass}
                onChange={(event) => setSelectedClass(event.target.value)}
                aria-label="Filter by class"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All classes</option>
                {classes.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
              </select>
            </div>
          </div>

          {filteredClasses.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filteredClasses.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-orange-200 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${item.accent}`}>
                        <MdMenuBook aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-['Outfit'] text-lg font-semibold">{item.name}</h3>
                        <p className="mt-0.5 text-xs text-neutral-500">{item.room}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-100 rounded-xl bg-neutral-50 py-3">
                    <div className="px-3 text-center">
                      <p className="text-lg font-bold text-neutral-900">{item.students}</p>
                      <p className="mt-1 text-[10px] text-neutral-500">Students</p>
                    </div>
                    <div className="px-3 text-center">
                      <p className="text-lg font-bold text-neutral-900">{item.batches}</p>
                      <p className="mt-1 text-[10px] text-neutral-500">Batches</p>
                    </div>
                    <div className="px-3 text-center">
                      <p className="text-lg font-bold text-neutral-900">{item.subjects.length}</p>
                      <p className="mt-1 text-[10px] text-neutral-500">Subjects</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-neutral-500">Class capacity</span>
                      <span className="font-semibold text-neutral-700">
                        {item.students} / {item.capacity}
                      </span>
                    </div>
                    <div
                      className="h-2 overflow-hidden rounded-full bg-neutral-100"
                      role="progressbar"
                      aria-label={`${item.name} capacity`}
                      aria-valuemin={0}
                      aria-valuemax={item.capacity}
                      aria-valuenow={item.students}
                    >
                      <div
                        className="h-full rounded-full bg-orange-500"
                        style={{ width: `${(item.students / item.capacity) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 border-t border-neutral-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-xs text-neutral-600">
                      <MdPerson className="text-base text-neutral-400" aria-hidden="true" />
                      <span>{item.teacher}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <MdCalendarToday className="text-base text-neutral-400" aria-hidden="true" />
                      <span>{item.schedule}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-md border border-neutral-200 px-2 py-1 text-[10px] font-medium text-neutral-600"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-12 text-center text-sm text-neutral-500">
              No classes match your search.
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article
            id="weekly-schedule"
            className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Weekly schedule</h2>
                <p className="mt-1 text-xs text-neutral-500">Upcoming class sessions</p>
              </div>
              <MdCalendarToday className="text-xl text-orange-600" aria-hidden="true" />
            </div>
            <div className="divide-y divide-neutral-100">
              {schedule.map((item) => (
                <div
                  key={`${item.time}-${item.className}`}
                  className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <span className="w-20 shrink-0 text-xs font-semibold text-neutral-500">
                    {item.time}
                  </span>
                  <span className="h-8 w-1 shrink-0 rounded-full bg-orange-500" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-neutral-800">
                      {item.className} <span className="font-normal text-neutral-500">· {item.subject}</span>
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">{item.teacher}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="font-['Outfit'] text-lg font-semibold">Subject coverage</h2>
              <p className="mt-1 text-xs text-neutral-500">Subjects available across classes</p>
            </div>
            <div className="space-y-4">
              {subjectCoverage.map(({ subject, count }) => (
                <div key={subject}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-neutral-700">{subject}</span>
                    <span className="text-neutral-500">
                      {count} {count === 1 ? "class" : "classes"}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-neutral-900"
                      style={{ width: `${(count / maxSubjectCoverage) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#weekly-schedule"
              className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-orange-600 transition-colors hover:text-orange-700"
            >
              View weekly schedule <MdArrowForward aria-hidden="true" />
            </a>
          </article>
        </section>
      </div>

      {showEntryForm && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="class-entry-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  New class
                </p>
                <h2 id="class-entry-title" className="mt-1 font-['Outfit'] text-xl font-semibold">
                  Create class
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEntryForm(false)}
                aria-label="Close class form"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={submitClass} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Class name</span>
                  <input
                    name="name"
                    value={classForm.name}
                    onChange={updateClassForm}
                    required
                    autoFocus
                    placeholder="e.g. Class 8"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Class teacher</span>
                  <input
                    name="teacher"
                    value={classForm.teacher}
                    onChange={updateClassForm}
                    required
                    placeholder="Enter teacher name"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Students</span>
                  <input
                    name="students"
                    type="number"
                    min="0"
                    value={classForm.students}
                    onChange={updateClassForm}
                    required
                    placeholder="Current enrollment"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Capacity</span>
                  <input
                    name="capacity"
                    type="number"
                    min="1"
                    value={classForm.capacity}
                    onChange={updateClassForm}
                    required
                    placeholder="Maximum students"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Batches</span>
                  <input
                    name="batches"
                    type="number"
                    min="1"
                    value={classForm.batches}
                    onChange={updateClassForm}
                    required
                    placeholder="Number of batches"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Room</span>
                  <input
                    name="room"
                    value={classForm.room}
                    onChange={updateClassForm}
                    required
                    placeholder="e.g. Room 05"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Weekly schedule</span>
                  <input
                    name="schedule"
                    value={classForm.schedule}
                    onChange={updateClassForm}
                    required
                    placeholder="e.g. Mon, Wed, Fri · 9:00 AM"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Subjects</span>
                  <input
                    name="subjects"
                    value={classForm.subjects}
                    onChange={updateClassForm}
                    required
                    placeholder="Separate subjects with commas"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                  <span className="mt-1 block text-[10px] text-neutral-400">
                    Example: Mathematics, Science, English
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
                  Create class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Classes