import { useState } from "react";
import {
  MdAdd,
  MdClose,
  MdEmail,
  MdGroups,
  MdMenuBook,
  MdPhone,
  MdSearch,
  MdCameraAlt,
} from "react-icons/md";

const initialTeachers = [
  {
    name: "Ananya Sharma",
    initials: "AS",
    subject: "Mathematics",
    email: "ananya.sharma@example.com",
    phone: "+91 98765 43210",
    address: "Patna, Bihar",
    classes: "Classes 9–12",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
    avatar: "bg-orange-100 text-orange-700",
  },
  {
    name: "Rahul Verma",
    initials: "RV",
    subject: "Physics",
    email: "rahul.verma@example.com",
    phone: "+91 98765 43211",
    address: "Patna, Bihar",
    classes: "Classes 11–12",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    avatar: "bg-blue-100 text-blue-700",
  },
  {
    name: "Priya Singh",
    initials: "PS",
    subject: "Chemistry",
    email: "priya.singh@example.com",
    phone: "+91 98765 43212",
    address: "Danapur, Bihar",
    classes: "Classes 10–12",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    avatar: "bg-violet-100 text-violet-700",
  },
  {
    name: "Amit Kumar",
    initials: "AK",
    subject: "English",
    email: "amit.kumar@example.com",
    phone: "+91 98765 43213",
    address: "Kankarbagh, Patna",
    classes: "Classes 8–10",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    avatar: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Neha Patel",
    initials: "NP",
    subject: "Biology",
    email: "neha.patel@example.com",
    phone: "+91 98765 43214",
    address: "Boring Road, Patna",
    classes: "Classes 9–12",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    avatar: "bg-pink-100 text-pink-700",
  },
];

const Teachers = () => {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [teacherForm, setTeacherForm] = useState({
    name: "",
    subject: "",
    email: "",
    phone: "",
    address: "",
    classes: "",
    image: "",
  });
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredTeachers = teachers.filter((teacher) =>
    [teacher.name, teacher.subject, teacher.email, teacher.phone, teacher.address].some((value) =>
      value.toLowerCase().includes(normalizedSearch)
    )
  );
  const subjectCount = new Set(teachers.map((teacher) => teacher.subject)).size;

  const updateTeacherForm = (event) => {
    const { name, value } = event.target;
    setTeacherForm((current) => ({ ...current, [name]: value }));
  };

  const submitTeacher = (event) => {
    event.preventEventDefault();
    const initials = teacherForm.name
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

    if (!initials) return;

    setTeachers((current) => [
      {
        ...teacherForm,
        name: teacherForm.name.trim(),
        subject: teacherForm.subject.trim(),
        email: teacherForm.email.trim(),
        phone: teacherForm.phone.trim(),
        address: teacherForm.address.trim(),
        classes: teacherForm.classes.trim(),
        initials,
        avatar: "bg-orange-100 text-orange-700",
      },
      ...current,
    ]);
    setTeacherForm({
      name: "",
      subject: "",
      email: "",
      phone: "",
      address: "",
      classes: "",
      image: "",
    });
    setShowEntryForm(false);
  };

  const summaryCards = [
    { label: "Total teachers", value: teachers.length, icon: <MdGroups />, color: "text-orange-600 bg-orange-50" },
    { label: "Phone records", value: teachers.filter((teacher) => teacher.phone).length, icon: <MdPhone />, color: "text-emerald-600 bg-emerald-50" },
    { label: "Subjects covered", value: subjectCount, icon: <MdMenuBook />, color: "text-blue-600 bg-blue-50" },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Academic Management / Teachers
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Teachers
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              View and manage your teaching staff.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEntryForm(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 sm:self-auto"
          >
            <MdAdd className="text-lg" />
            Add teacher
          </button>
        </header>

        <section aria-label="Teacher summary" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <div>
                <p className="text-sm text-neutral-500">{card.label}</p>
                <p className="mt-2 font-['Outfit'] text-2xl font-bold">{card.value}</p>
              </div>
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${card.color}`}>
                {card.icon}
              </span>
            </article>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="flex flex-col gap-4 border-b border-neutral-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="font-['Outfit'] text-lg font-semibold">All teachers</h2>
              <p className="mt-1 text-xs text-neutral-500">
                {filteredTeachers.length} {filteredTeachers.length === 1 ? "teacher" : "teachers"} shown
              </p>
            </div>
            <label className="flex w-full items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400 sm:max-w-xs">
              <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search teachers"
                aria-label="Search teachers"
                className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="bg-neutral-50/80 text-[10px] uppercase tracking-wider text-neutral-400">
                  <th className="px-6 py-4 font-semibold">Teacher</th>
                  <th className="px-4 py-4 font-semibold">Subject</th>
                  <th className="px-4 py-4 font-semibold">Classes</th>
                  <th className="px-4 py-4 font-semibold">Phone</th>
                  <th className="px-4 py-4 font-semibold">Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.email} className="transition-colors hover:bg-neutral-50/70">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {teacher.image ? (
                          <img
                            src={teacher.image}
                            alt={teacher.name}
                            className="h-10 w-10 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${teacher.avatar}`}>
                            {teacher.initials}
                          </span>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">{teacher.name}</p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                            <MdEmail aria-hidden="true" />
                            {teacher.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-neutral-700">{teacher.subject}</td>
                    <td className="px-4 py-4 text-sm text-neutral-600">{teacher.classes}</td>
                    <td className="px-4 py-4">
                      <span className="flex items-center gap-1.5 text-sm text-neutral-600">
                        <MdPhone aria-hidden="true" />
                        {teacher.phone}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-neutral-600">{teacher.address}</td>
                  </tr>
                ))}
                {filteredTeachers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-sm text-neutral-500">
                      No teachers match “{searchTerm}”.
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
            aria-labelledby="teacher-entry-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  New teacher
                </p>
                <h2 id="teacher-entry-title" className="mt-1 font-['Outfit'] text-xl font-semibold">
                  Add teacher
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEntryForm(false)}
                aria-label="Close teacher form"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={submitTeacher} className="p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Full name
                  </span>
                  <input
                    name="name"
                    value={teacherForm.name}
                    onChange={updateTeacherForm}
                    required
                    autoFocus
                    placeholder="Enter teacher name"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Subject
                  </span>
                  <input
                    name="subject"
                    value={teacherForm.subject}
                    onChange={updateTeacherForm}
                    required
                    placeholder="e.g. Mathematics"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Email address
                  </span>
                  <input
                    name="email"
                    type="email"
                    value={teacherForm.email}
                    onChange={updateTeacherForm}
                    required
                    placeholder="teacher@example.com"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Phone number
                  </span>
                  <input
                    name="phone"
                    type="tel"
                    value={teacherForm.phone}
                    onChange={updateTeacherForm}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Classes
                  </span>
                  <input
                    name="classes"
                    value={teacherForm.classes}
                    onChange={updateTeacherForm}
                    required
                    placeholder="e.g. Classes 9–12"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Address
                  </span>
                  <input
                    name="address"
                    value={teacherForm.address}
                    onChange={updateTeacherForm}
                    required
                    placeholder="Enter full address"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Teacher image
                  </span>
                  <span className="flex items-center gap-3 rounded-xl border border-dashed border-neutral-300 px-4 py-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl text-orange-600">
                      <MdCameraAlt />
                    </span>
                    <input
                      name="image"
                      type="file"
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) {
                          const imageUrl = URL.createObjectURL(file);
                          setTeacherForm((current) => ({ ...current, image: imageUrl }));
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
                  Add teacher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Teachers;