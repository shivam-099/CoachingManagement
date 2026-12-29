import { useState } from "react";
import {
  MdAccessTime,
  MdAdd,
  MdCalendarToday,
  MdGroups,
  MdLocationOn,
  MdPerson,
  MdSearch,
  MdSchool,
} from "react-icons/md";

const batches = [
  {
    code: "MTH-09-A",
    name: "Morning Batch",
    className: "Class 9",
    subject: "Mathematics",
    teacher: "Neha Patel",
    time: "8:00 – 9:30 AM",
    days: "Mon, Wed, Fri",
    period: "Morning",
    room: "Room 03",
    students: 32,
    capacity: 40,
    status: "Enrolling",
    accent: "bg-orange-50 text-orange-700",
  },
  {
    code: "SCI-09-B",
    name: "Afternoon Batch",
    className: "Class 9",
    subject: "Science",
    teacher: "Amit Kumar",
    time: "1:00 – 2:30 PM",
    days: "Tue, Thu, Sat",
    period: "Afternoon",
    room: "Room 04",
    students: 28,
    capacity: 35,
    status: "Enrolling",
    accent: "bg-blue-50 text-blue-700",
  },
  {
    code: "PHY-10-A",
    name: "Morning Batch",
    className: "Class 10",
    subject: "Physics",
    teacher: "Ananya Sharma",
    time: "10:00 – 11:30 AM",
    days: "Mon, Tue, Thu",
    period: "Morning",
    room: "Room 01",
    students: 40,
    capacity: 40,
    status: "Full",
    accent: "bg-violet-50 text-violet-700",
  },
  {
    code: "CHE-11-E",
    name: "Evening Batch",
    className: "Class 11",
    subject: "Chemistry",
    teacher: "Rahul Verma",
    time: "4:00 – 5:30 PM",
    days: "Tue, Thu, Sat",
    period: "Evening",
    room: "Room 02",
    students: 26,
    capacity: 32,
    status: "Enrolling",
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    code: "BIO-12-A",
    name: "Afternoon Batch",
    className: "Class 12",
    subject: "Biology",
    teacher: "Priya Singh",
    time: "2:00 – 3:30 PM",
    days: "Mon, Wed, Fri",
    period: "Afternoon",
    room: "Room 05",
    students: 34,
    capacity: 36,
    status: "Enrolling",
    accent: "bg-pink-50 text-pink-700",
  },
  {
    code: "ENG-10-E",
    name: "Evening Batch",
    className: "Class 10",
    subject: "English",
    teacher: "Kavita Rao",
    time: "5:00 – 6:00 PM",
    days: "Mon, Wed, Fri",
    period: "Evening",
    room: "Room 06",
    students: 22,
    capacity: 30,
    status: "Enrolling",
    accent: "bg-amber-50 text-amber-700",
  },
];

const Batches = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("All time slots");
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const totalStudents = batches.reduce((total, batch) => total + batch.students, 0);
  const totalCapacity = batches.reduce((total, batch) => total + batch.capacity, 0);
  const availableSeats = totalCapacity - totalStudents;
  const capacityUtilization = Math.round((totalStudents / totalCapacity) * 100);

  const filteredBatches = batches.filter((batch) => {
    const matchesPeriod =
      selectedPeriod === "All time slots" || batch.period === selectedPeriod;
    const matchesSearch = [
      batch.code,
      batch.name,
      batch.className,
      batch.subject,
      batch.teacher,
      batch.room,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));

    return matchesPeriod && matchesSearch;
  });

  const summaryCards = [
    {
      label: "Total batches",
      value: batches.length,
      note: "Across all class levels",
      icon: <MdCalendarToday />,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Students enrolled",
      value: totalStudents,
      note: "Across all batches",
      icon: <MdGroups />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Seats available",
      value: availableSeats,
      note: "Open for enrollment",
      icon: <MdSchool />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Capacity utilization",
      value: `${capacityUtilization}%`,
      note: "Overall batch capacity",
      icon: <MdAccessTime />,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Academic Management / Batches
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Batches
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Manage class schedules, instructors, and enrollment capacity.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 sm:self-auto"
          >
            <MdAdd className="text-lg" />
            Create batch
          </button>
        </header>

        <section
          aria-label="Batch summary"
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

        <section>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-['Outfit'] text-xl font-semibold">Batch directory</h2>
              <p className="mt-1 text-sm text-neutral-500">
                {filteredBatches.length} of {batches.length} batches
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search batches, classes..."
                  aria-label="Search batches"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400 sm:w-56"
                />
              </label>
              <select
                value={selectedPeriod}
                onChange={(event) => setSelectedPeriod(event.target.value)}
                aria-label="Filter by time slot"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All time slots</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>
          </div>

          {filteredBatches.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filteredBatches.map((batch) => {
                const occupancy = Math.round((batch.students / batch.capacity) * 100);

                return (
                  <article
                    key={batch.code}
                    className="rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-orange-200 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${batch.accent}`}>
                          <MdGroups aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                            {batch.code}
                          </p>
                          <h3 className="mt-1 truncate font-['Outfit'] text-lg font-semibold">
                            {batch.className} · {batch.subject}
                          </h3>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                        batch.status === "Full"
                          ? "bg-neutral-100 text-neutral-600"
                          : "bg-emerald-50 text-emerald-700"
                      }`}>
                        {batch.status}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-xs text-neutral-600">
                      <span className="inline-flex items-center gap-2">
                        <MdAccessTime className="text-base text-neutral-400" aria-hidden="true" />
                        {batch.time}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MdCalendarToday className="text-base text-neutral-400" aria-hidden="true" />
                        {batch.days}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                      <div className="flex items-center gap-2 text-xs text-neutral-600">
                        <MdPerson className="text-base text-neutral-400" aria-hidden="true" />
                        <span>{batch.teacher}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                        <MdLocationOn className="text-base text-neutral-400" aria-hidden="true" />
                        {batch.room}
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-medium text-neutral-600">{batch.name}</span>
                        <span className="text-neutral-500">
                          {batch.students} / {batch.capacity} students
                        </span>
                      </div>
                      <div
                        className="h-2 overflow-hidden rounded-full bg-neutral-100"
                        role="progressbar"
                        aria-label={`${batch.code} enrollment`}
                        aria-valuemin={0}
                        aria-valuemax={batch.capacity}
                        aria-valuenow={batch.students}
                      >
                        <div
                          className={`h-full rounded-full ${
                            batch.status === "Full" ? "bg-neutral-500" : "bg-orange-500"
                          }`}
                          style={{ width: `${occupancy}%` }}
                        />
                      </div>
                      <p className="mt-2 text-right text-[10px] text-neutral-400">
                        {batch.capacity - batch.students} seats remaining
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-12 text-center text-sm text-neutral-500">
              No batches match your search or selected time slot.
            </div>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-['Outfit'] text-lg font-semibold">Time slot overview</h2>
              <p className="mt-1 text-xs text-neutral-500">
                How batches are distributed throughout the day
              </p>
            </div>
            <MdCalendarToday className="text-xl text-orange-600" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {["Morning", "Afternoon", "Evening"].map((period) => {
              const periodBatches = batches.filter((batch) => batch.period === period);

              return (
                <div key={period} className="rounded-xl bg-neutral-50 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-neutral-800">{period}</p>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-neutral-600">
                      {periodBatches.length} {periodBatches.length === 1 ? "batch" : "batches"}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {periodBatches.map((batch) => (
                      <p key={batch.code} className="text-xs text-neutral-500">
                        {batch.time} <span className="text-neutral-300">·</span> {batch.className}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Batches