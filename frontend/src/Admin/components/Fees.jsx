import { useMemo, useState } from "react";
import {
  MdAdd,
  MdArrowDownward,
  MdCheckCircle,
  MdClose,
  MdDownload,
  MdGroups,
  MdPayments,
  MdPending,
  MdSearch,
  MdSchool,
  MdWork,
} from "react-icons/md";

const initialPayments = [
  {
    id: "PAY-STU-1201",
    name: "Aarav Sharma",
    initials: "AS",
    role: "Student",
    description: "December tuition fee",
    group: "Class 10",
    date: "29 Dec, 2026",
    amount: 5500,
    status: "Paid",
    method: "UPI",
    avatar: "bg-orange-100 text-orange-700",
  },
  {
    id: "PAY-TCH-0411",
    name: "Ananya Sharma",
    initials: "AS",
    role: "Teacher",
    description: "December salary",
    group: "Mathematics",
    date: "28 Dec, 2026",
    amount: 42000,
    status: "Paid",
    method: "Bank transfer",
    avatar: "bg-violet-100 text-violet-700",
  },
  {
    id: "PAY-STU-1202",
    name: "Priya Kumari",
    initials: "PK",
    role: "Student",
    description: "January tuition fee",
    group: "Class 12",
    date: "27 Dec, 2026",
    amount: 6500,
    status: "Pending",
    method: "Cash",
    avatar: "bg-blue-100 text-blue-700",
  },
  {
    id: "PAY-TCH-0412",
    name: "Rahul Verma",
    initials: "RV",
    role: "Teacher",
    description: "December salary",
    group: "Physics",
    date: "27 Dec, 2026",
    amount: 38000,
    status: "Paid",
    method: "Bank transfer",
    avatar: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "PAY-STU-1203",
    name: "Rahul Kumar",
    initials: "RK",
    role: "Student",
    description: "December tuition fee",
    group: "Class 9",
    date: "26 Dec, 2026",
    amount: 5000,
    status: "Overdue",
    method: "Pending",
    avatar: "bg-pink-100 text-pink-700",
  },
  {
    id: "PAY-TCH-0413",
    name: "Priya Singh",
    initials: "PS",
    role: "Teacher",
    description: "December salary",
    group: "Chemistry",
    date: "26 Dec, 2026",
    amount: 40000,
    status: "Pending",
    method: "Bank transfer",
    avatar: "bg-amber-100 text-amber-700",
  },
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const Fees = () => {
  const [payments, setPayments] = useState(initialPayments);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All payments");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [showEntryForm, setShowEntryForm] = useState(false);
  const [paymentRole, setPaymentRole] = useState("Student");
  const [paymentForm, setPaymentForm] = useState({
    name: "",
    group: "",
    description: "",
    amount: "",
    status: "Paid",
    method: "UPI",
  });
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredPayments = payments.filter((payment) => {
    const matchesRole =
      selectedRole === "All payments" || payment.role === selectedRole;
    const matchesStatus =
      selectedStatus === "All statuses" || payment.status === selectedStatus;
    const matchesSearch = [
      payment.id,
      payment.name,
      payment.description,
      payment.group,
      payment.method,
    ].some((value) => value.toLowerCase().includes(normalizedSearch));

    return matchesRole && matchesStatus && matchesSearch;
  });

  const totals = useMemo(() => {
    const paid = payments.filter((payment) => payment.status === "Paid");
    const pending = payments.filter((payment) => payment.status !== "Paid");
    return {
      paidAmount: paid.reduce((total, payment) => total + payment.amount, 0),
      pendingAmount: pending.reduce((total, payment) => total + payment.amount, 0),
      studentCount: payments.filter((payment) => payment.role === "Student").length,
      teacherCount: payments.filter((payment) => payment.role === "Teacher").length,
    };
  }, [payments]);

  const openEntryForm = (role = "Student") => {
    setPaymentRole(role);
    setPaymentForm({
      name: "",
      group: "",
      description: role === "Student" ? "Tuition fee payment" : "Monthly salary",
      amount: "",
      status: "Paid",
      method: role === "Student" ? "UPI" : "Bank transfer",
    });
    setShowEntryForm(true);
  };

  const updatePaymentForm = (event) => {
    const { name, value } = event.target;
    setPaymentForm((current) => ({ ...current, [name]: value }));
  };

  const submitPayment = (event) => {
    event.preventEventDefault();
    const amount = Number(paymentForm.amount);
    if (!paymentForm.name.trim() || !paymentForm.group.trim() || amount <= 0) return;

    const initials = paymentForm.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

    setPayments((current) => [
      {
        id: `PAY-${paymentRole === "Student" ? "STU" : "TCH"}-${Date.now().toString().slice(-6)}`,
        name: paymentForm.name.trim(),
        initials,
        role: paymentRole,
        description: paymentForm.description.trim(),
        group: paymentForm.group.trim(),
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        amount,
        status: paymentForm.status,
        method: paymentForm.method,
        avatar:
          paymentRole === "Student"
            ? "bg-blue-100 text-blue-700"
            : "bg-violet-100 text-violet-700",
      },
      ...current,
    ]);
    setShowEntryForm(false);
  };

  const summaryCards = [
    {
      label: "Total collected",
      value: currency.format(totals.paidAmount),
      note: "Completed payments",
      icon: <MdArrowDownward />,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Pending / overdue",
      value: currency.format(totals.pendingAmount),
      note: "Needs follow-up",
      icon: <MdPending />,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Student payments",
      value: totals.studentCount,
      note: "Recent fee records",
      icon: <MdGroups />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Teacher payments",
      value: totals.teacherCount,
      note: "Recent salary records",
      icon: <MdWork />,
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <main className="min-w-0 flex-1 bg-[#fafafa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Finance / Payments
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Fees &amp; Payroll
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Manage student fee collection and teacher salary payments.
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
              onClick={() => openEntryForm("Student")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
            >
              <MdAdd className="text-lg" />
              Record payment
            </button>
          </div>
        </header>

        <section
          aria-label="Payment summary"
          className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <div className="min-w-0">
                <p className="text-sm text-neutral-500">{card.label}</p>
                <p className="mt-2 truncate font-['Outfit'] text-2xl font-bold">{card.value}</p>
                <p className="mt-1 text-xs text-neutral-400">{card.note}</p>
              </div>
              <span className={`ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${card.color}`}>
                {card.icon}
              </span>
            </article>
          ))}
        </section>

        <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_19rem]">
          <article className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Payment overview</h2>
                <p className="mt-1 text-xs text-neutral-500">Monthly fee and payroll activity</p>
              </div>
              <MdPayments className="text-xl text-orange-600" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-blue-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
                  <MdGroups />
                  Student fees
                </div>
                <p className="mt-3 font-['Outfit'] text-2xl font-bold text-neutral-900">
                  {currency.format(
                    payments
                      .filter((payment) => payment.role === "Student")
                      .reduce((total, payment) => total + payment.amount, 0)
                  )}
                </p>
                <p className="mt-1 text-xs text-blue-700">Recent fee transactions</p>
              </div>
              <div className="rounded-xl bg-violet-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-violet-800">
                  <MdSchool />
                  Teacher payroll
                </div>
                <p className="mt-3 font-['Outfit'] text-2xl font-bold text-neutral-900">
                  {currency.format(
                    payments
                      .filter((payment) => payment.role === "Teacher")
                      .reduce((total, payment) => total + payment.amount, 0)
                  )}
                </p>
                <p className="mt-1 text-xs text-violet-700">Recent salary transactions</p>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl bg-neutral-950 p-5 text-white sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-400">
              Collection health
            </p>
            <p className="mt-4 font-['Outfit'] text-3xl font-bold">
              {Math.round((totals.paidAmount / (totals.paidAmount + totals.pendingAmount)) * 100)}%
            </p>
            <p className="mt-2 text-sm text-neutral-400">of recent payments collected</p>
            <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                style={{
                  width: `${Math.round(
                    (totals.paidAmount / (totals.paidAmount + totals.pendingAmount)) * 100
                  )}%`,
                }}
              />
            </div>
          </article>
        </section>

        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <div className="flex flex-col gap-4 border-b border-neutral-100 px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-['Outfit'] text-lg font-semibold">Payment records</h2>
              <p className="mt-1 text-xs text-neutral-500">
                Showing {filteredPayments.length} of {payments.length} records
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(14rem,1fr)_auto_auto]">
              <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400">
                <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search name, ID, class..."
                  aria-label="Search payment records"
                  className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                />
              </label>
              <select
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
                aria-label="Filter by payment type"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All payments</option>
                <option>Student</option>
                <option>Teacher</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                aria-label="Filter by payment status"
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400"
              >
                <option>All statuses</option>
                <option>Paid</option>
                <option>Pending</option>
                <option>Overdue</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="bg-neutral-50/80 text-[10px] uppercase tracking-wider text-neutral-400">
                  <th className="px-6 py-4 font-semibold">Person</th>
                  <th className="px-4 py-4 font-semibold">Payment</th>
                  <th className="px-4 py-4 font-semibold">Date</th>
                  <th className="px-4 py-4 font-semibold">Amount</th>
                  <th className="px-4 py-4 font-semibold">Method</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="transition-colors hover:bg-neutral-50/70">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${payment.avatar}`}>
                          {payment.initials}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-neutral-900">{payment.name}</p>
                          <p className="mt-1 text-xs text-neutral-500">
                            {payment.role} · {payment.group}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-neutral-700">{payment.description}</p>
                      <p className="mt-1 text-xs text-neutral-500">{payment.id}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-neutral-600">{payment.date}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-neutral-900">
                      {currency.format(payment.amount)}
                    </td>
                    <td className="px-4 py-4 text-sm text-neutral-600">{payment.method}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        payment.status === "Paid"
                          ? "bg-emerald-50 text-emerald-700"
                          : payment.status === "Pending"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-red-50 text-red-700"
                      }`}>
                        {payment.status === "Paid" && <MdCheckCircle />}
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {filteredPayments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-sm text-neutral-500">
                      No payment records match your search or filters.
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
            aria-labelledby="payment-entry-title"
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-orange-600">
                  New payment
                </p>
                <h2 id="payment-entry-title" className="mt-1 font-['Outfit'] text-xl font-semibold">
                  Record fee or salary payment
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowEntryForm(false)}
                aria-label="Close payment form"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
              >
                <MdClose />
              </button>
            </div>

            <form onSubmit={submitPayment} className="p-5 sm:p-6">
              <div className="grid grid-cols-2 rounded-xl bg-neutral-100 p-1">
                {["Student", "Teacher"].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      setPaymentRole(role);
                      setPaymentForm((current) => ({
                        ...current,
                        description:
                          role === "Student" ? "Tuition fee payment" : "Monthly salary",
                        method: role === "Student" ? "UPI" : "Bank transfer",
                      }));
                    }}
                    className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                      paymentRole === role
                        ? role === "Student"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-violet-600 text-white shadow-sm"
                        : "text-neutral-500 hover:text-neutral-800"
                    }`}
                  >
                    {role} payment
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    {paymentRole} name
                  </span>
                  <input
                    name="name"
                    value={paymentForm.name}
                    onChange={updatePaymentForm}
                    required
                    autoFocus
                    placeholder={paymentRole === "Student" ? "Enter student name" : "Enter teacher name"}
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    {paymentRole === "Student" ? "Class / batch" : "Subject / department"}
                  </span>
                  <input
                    name="group"
                    value={paymentForm.group}
                    onChange={updatePaymentForm}
                    required
                    placeholder={paymentRole === "Student" ? "e.g. Class 10" : "e.g. Mathematics"}
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Payment description
                  </span>
                  <input
                    name="description"
                    value={paymentForm.description}
                    onChange={updatePaymentForm}
                    required
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Amount (₹)
                  </span>
                  <input
                    name="amount"
                    type="number"
                    min="1"
                    value={paymentForm.amount}
                    onChange={updatePaymentForm}
                    required
                    placeholder="Enter amount"
                    className="w-full rounded-xl border border-neutral-200 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Payment status
                  </span>
                  <select
                    name="status"
                    value={paymentForm.status}
                    onChange={updatePaymentForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>Paid</option>
                    <option>Pending</option>
                    <option>Overdue</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-xs font-semibold text-neutral-600">
                    Payment method
                  </span>
                  <select
                    name="method"
                    value={paymentForm.method}
                    onChange={updatePaymentForm}
                    className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>UPI</option>
                    <option>Cash</option>
                    <option>Bank transfer</option>
                    <option>Cheque</option>
                    <option>Pending</option>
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
                  className={`rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm ${
                    paymentRole === "Student"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-violet-600 hover:bg-violet-700"
                  }`}
                >
                  Save {paymentRole.toLowerCase()} payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Fees;
