import { useState } from "react";
import {
  MdAdd,
  MdAssessment,
  MdChevronRight,
  MdDownload,
  MdEmojiEvents,
  MdSearch,
  MdTrendingUp,
} from "react-icons/md";

const results = [
  {
    student: "Aarav Sharma",
    initials: "AS",
    id: "STU-2601",
    className: "Class 10",
    subject: "Mathematics",
    exam: "Mid-term Examination",
    marks: 92,
    total: 100,
    grade: "A+",
    status: "Passed",
    avatar: "bg-orange-100 text-orange-700",
  },
  {
    student: "Priya Kumari",
    initials: "PK",
    id: "STU-2602",
    className: "Class 12",
    subject: "Physics",
    exam: "Unit Test 3",
    marks: 88,
    total: 100,
    grade: "A",
    status: "Passed",
    avatar: "bg-violet-100 text-violet-700",
  },
  {
    student: "Rahul Kumar",
    initials: "RK",
    id: "STU-2603",
    className: "Class 9",
    subject: "Science",
    exam: "Mid-term Examination",
    marks: 64,
    total: 100,
    grade: "C",
    status: "Passed",
    avatar: "bg-blue-100 text-blue-700",
  },
  {
    student: "Ananya Singh",
    initials: "AS",
    id: "STU-2604",
    className: "Class 11",
    subject: "Chemistry",
    exam: "Unit Test 2",
    marks: 47,
    total: 100,
    grade: "D",
    status: "Reappear",
    avatar: "bg-emerald-100 text-emerald-700",
  },
  {
    student: "Kabir Mehta",
    initials: "KM",
    id: "STU-2605",
    className: "Class 10",
    subject: "English",
    exam: "Unit Test 3",
    marks: 76,
    total: 100,
    grade: "B+",
    status: "Passed",
    avatar: "bg-amber-100 text-amber-700",
  },
];

const Results = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const averageScore = Math.round(
    results.reduce((total, result) => total + result.marks, 0) / results.length
  );
  const highestScore = Math.max(...results.map((result) => result.marks));
  const passedCount = results.filter((result) => result.status === "Passed").length;
  const reappearCount = results.length - passedCount;
  const filteredResults = results.filter((result) => {
    const matchesStatus =
      selectedStatus === "All statuses" || result.status === selectedStatus;
    const matchesSearch = [
      result.student,
      result.id,
      result.className,
      result.subject,
      result.exam,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));
    return matchesStatus && matchesSearch;
  });

  const summaryCards = [
    { label: "Results published", value: results.length, note: "Across recent exams", icon: <MdAssessment />, color: "bg-orange-50 text-orange-600" },
    { label: "Average score", value: `${averageScore}%`, note: "Overall performance", icon: <MdTrendingUp />, color: "bg-blue-50 text-blue-600" },
    { label: "Highest score", value: `${highestScore}%`, note: "Top student result", icon: <MdEmojiEvents />, color: "bg-violet-50 text-violet-600" },
    { label: "Pass / reappear", value: `${passedCount}/${reappearCount}`, note: "Current result status", icon: <MdEmojiEvents />, color: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Academic Management / Results
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Results
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Review exam performance and student outcomes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50">
              <MdDownload className="text-lg" />
              Export
            </button>
            <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700">
              <MdAdd className="text-lg" />
              Add result
            </button>
          </div>
        </header>

        <section aria-label="Result summary" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <article key={card.label} className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5">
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
            <div>
              <h2 className="font-['Outfit'] text-lg font-semibold">Student results</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Showing {filteredResults.length} of {results.length} records
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto]">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search student, class, subject..."
                  aria-label="Search results"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                />
              </label>
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                aria-label="Filter by result status"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All statuses</option>
                <option>Passed</option>
                <option>Reappear</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-neutral-50/80 text-[10px] uppercase tracking-wider text-neutral-400">
                  <th className="px-6 py-4 font-semibold">Student</th>
                  <th className="px-4 py-4 font-semibold">Exam</th>
                  <th className="px-4 py-4 font-semibold">Marks</th>
                  <th className="px-4 py-4 font-semibold">Grade</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold"><span className="sr-only">Open result</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredResults.map((result) => (
                  <tr key={result.id} className="transition-colors hover:bg-neutral-50/70">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${result.avatar}`}>
                          {result.initials}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">{result.student}</p>
                          <p className="mt-1 text-xs text-neutral-500">{result.id} · {result.className}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-neutral-700">{result.subject}</p>
                      <p className="mt-1 text-xs text-neutral-500">{result.exam}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-neutral-800">
                        {result.marks}<span className="font-normal text-neutral-400">/{result.total}</span>
                      </p>
                      <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-neutral-100">
                        <div
                          className={`h-full rounded-full ${result.marks >= 75 ? "bg-emerald-500" : result.marks >= 50 ? "bg-orange-500" : "bg-red-500"}`}
                          style={{ width: `${result.marks}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-sm font-bold text-neutral-800">{result.grade}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${result.status === "Passed" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                        {result.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button type="button" aria-label={`Open ${result.student} result`} className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700">
                        <MdChevronRight />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredResults.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-sm text-neutral-500">
                      No results match your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Results;
