import { useState } from "react";
import {
  MdAdd,
  MdCampaign,
  MdChevronRight,
  MdClose,
  MdDelete,
  MdEdit,
  MdSearch,
  MdVisibility,
} from "react-icons/md";

const initialNotices = [
  {
    id: 1,
    title: "Winter Vacation Notice",
    category: "General",
    audience: "All students",
    date: "29 Dec, 2026",
    status: "Published",
    summary: "The coaching center will remain closed for winter vacation from January 1 to January 5.",
  },
  {
    id: 2,
    title: "Upcoming Mathematics Test",
    category: "Examination",
    audience: "Class 10",
    date: "28 Dec, 2026",
    status: "Published",
    summary: "A unit test for Mathematics will be held on January 4. Students should bring their test notebooks.",
  },
  {
    id: 3,
    title: "Monthly Fee Reminder",
    category: "Fee",
    audience: "All guardians",
    date: "26 Dec, 2026",
    status: "Published",
    summary: "Please clear the December fee before January 10 to avoid late payment charges.",
  },
  {
    id: 4,
    title: "Science Exhibition Registration",
    category: "Event",
    audience: "Classes 9–12",
    date: "24 Dec, 2026",
    status: "Draft",
    summary: "Registration for the annual science exhibition will open soon. Interested students may prepare projects.",
  },
];

const categoryStyles = {
  General: "bg-neutral-100 text-neutral-700",
  Examination: "bg-blue-50 text-blue-700",
  Fee: "bg-amber-50 text-amber-700",
  Event: "bg-violet-50 text-violet-700",
};

const Notices = () => {
  const [notices, setNotices] = useState(initialNotices);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [noticeForm, setNoticeForm] = useState({
    title: "",
    category: "General",
    audience: "",
    status: "Draft",
    summary: "",
  });
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const publishedCount = notices.filter((notice) => notice.status === "Published").length;
  const draftCount = notices.length - publishedCount;
  const updateNoticeForm = (event) => {
    const { name, value } = event.target;
    setNoticeForm((current) => ({ ...current, [name]: value }));
  };
  const submitNotice = (event) => {
    event.preventEventDefault();
    if (!noticeForm.title.trim() || !noticeForm.audience.trim() || !noticeForm.summary.trim()) return;

    setNotices((current) => [
      {
        id: Date.now(),
        title: noticeForm.title.trim(),
        category: noticeForm.category,
        audience: noticeForm.audience.trim(),
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        status: noticeForm.status,
        summary: noticeForm.summary.trim(),
      },
      ...current,
    ]);
    setNoticeForm({
      title: "",
      category: "General",
      audience: "",
      status: "Draft",
      summary: "",
    });
    setShowEntryForm(false);
  };

  const filteredNotices = notices.filter((notice) => {
    const matchesStatus =
      selectedStatus === "All statuses" || notice.status === selectedStatus;
    const matchesSearch = [
      notice.title,
      notice.category,
      notice.audience,
      notice.summary,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));
    return matchesStatus && matchesSearch;
  });

  const summaryCards = [
    { label: "Total notices", value: notices.length, note: "All announcements", icon: <MdCampaign />, color: "bg-orange-50 text-orange-600" },
    { label: "Published", value: publishedCount, note: "Visible to recipients", icon: <MdVisibility />, color: "bg-emerald-50 text-emerald-600" },
    { label: "Drafts", value: draftCount, note: "Waiting for review", icon: <MdEdit />, color: "bg-blue-50 text-blue-600" },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Communication / Notices
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Notices
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Create and manage announcements for students and guardians.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEntryForm(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 sm:self-auto"
          >
            <MdAdd className="text-lg" />
            Create notice
          </button>
        </header>

        <section
          aria-label="Notice summary"
          className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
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
              <h2 className="font-['Outfit'] text-lg font-semibold">Notice board</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Showing {filteredNotices.length} of {notices.length} notices
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto]">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search notices..."
                  aria-label="Search notices"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                />
              </label>
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                aria-label="Filter by notice status"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All statuses</option>
                <option>Published</option>
                <option>Draft</option>
              </select>
            </div>
          </div>

          {filteredNotices.length > 0 ? (
            <div className="divide-y divide-neutral-100">
              {filteredNotices.map((notice) => (
                <article
                  key={notice.id}
                  className="flex flex-col gap-4 p-5 transition-colors hover:bg-neutral-50/70 sm:flex-row sm:items-start sm:p-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                    <MdCampaign aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-['Outfit'] text-base font-semibold text-neutral-900">
                          {notice.title}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-500">
                          {notice.audience} · {notice.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${categoryStyles[notice.category]}`}>
                          {notice.category}
                        </span>
                        <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          notice.status === "Published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-neutral-100 text-neutral-600"
                        }`}>
                          {notice.status}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-600">
                      {notice.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSelectedNotice(notice)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                      >
                        View <MdChevronRight />
                      </button>
                      <button
                        type="button"
                        aria-label={`Edit ${notice.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                      >
                        <MdEdit />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${notice.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center text-sm text-neutral-500">
              No notices match your search or filters.
            </div>
          )}
        </section>
      </div>

      {selectedNotice && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-dialog-title"
            className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
                  {selectedNotice.category}
                </p>
                <h2 id="notice-dialog-title" className="mt-2 font-['Outfit'] text-xl font-semibold">
                  {selectedNotice.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label="Close notice"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              {selectedNotice.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
              <span>{selectedNotice.audience}</span>
              <span>·</span>
              <span>{selectedNotice.date}</span>
              <span>·</span>
              <span>{selectedNotice.status}</span>
            </div>
          </div>
        </div>
      )}

      {showEntryForm && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-entry-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  New notice
                </p>
                <h2 id="notice-entry-title" className="mt-1 font-['Outfit'] text-xl font-semibold">
                  Create notice
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEntryForm(false)}
                aria-label="Close notice form"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={submitNotice} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Notice title</span>
                  <input
                    name="title"
                    value={noticeForm.title}
                    onChange={updateNoticeForm}
                    required
                    autoFocus
                    placeholder="Enter notice title"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Category</span>
                  <select
                    name="category"
                    value={noticeForm.category}
                    onChange={updateNoticeForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>General</option>
                    <option>Examination</option>
                    <option>Fee</option>
                    <option>Event</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Audience</span>
                  <input
                    name="audience"
                    value={noticeForm.audience}
                    onChange={updateNoticeForm}
                    required
                    placeholder="e.g. Class 10"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Status</span>
                  <select
                    name="status"
                    value={noticeForm.status}
                    onChange={updateNoticeForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>Draft</option>
                    <option>Published</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">Notice message</span>
                  <textarea
                    name="summary"
                    value={noticeForm.summary}
                    onChange={updateNoticeForm}
                    required
                    rows={5}
                    placeholder="Write the notice details..."
                    className="w-full resize-none rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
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
                  Create notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Notices;
