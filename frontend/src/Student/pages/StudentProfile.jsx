import { useState } from 'react';
import {
  LuCheck,
  LuGraduationCap,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSave,
} from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all';

export default function StudentProfile() {
  const [profile, setProfile] = useState({
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@student.omcoaching.com',
    guardianName: 'Mr. Vivek Sharma',
    guardianPhone: '+91 98765 01234',
    address: 'Sector 4, Central Market, Near Landmark Tower',
  });
  const [saved, setSaved] = useState(false);

  const [prefs, setPrefs] = useState({
    classReminders: true,
    assignmentAlerts: true,
    resultUpdates: true,
    feeReminders: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const togglePref = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <StudentLayout
      eyebrow="Account"
      title="Student Profile"
      subtitle="Manage your contact details, academic enrollment info, and alerts."
      searchPlaceholder="Search settings..."
    >
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Identity Summary Card */}
        <aside className="lg:col-span-4 bg-white border border-neutral-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-neutral-950 text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
              AS
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold text-neutral-950 truncate">
                {profile.name}
              </h2>
              <p className="text-xs text-orange-600 font-semibold mt-0.5">Roll No. OM-26-114</p>
              <p className="text-xs text-neutral-500 mt-0.5">Class 11th · IIT-JEE Batch A</p>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 space-y-3 text-sm text-neutral-700">
            <div className="flex items-center gap-3">
              <LuGraduationCap className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>Session 2026–2027 (Morning Batch)</span>
            </div>
            <div className="flex items-center gap-3">
              <LuPhone className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>{profile.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <LuMail className="w-4 h-4 text-neutral-400 shrink-0" />
              <span className="truncate">{profile.email}</span>
            </div>
            <div className="flex items-start gap-3">
              <LuMapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
              <span>{profile.address}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-100 grid grid-cols-2 gap-4">
            <div>
              <div className="font-display text-2xl font-bold text-neutral-950">94%</div>
              <div className="text-[11px] text-neutral-500">Attendance</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-orange-600">#4</div>
              <div className="text-[11px] text-neutral-500">Batch Rank</div>
            </div>
          </div>
        </aside>

        {/* Editable Details & Preferences */}
        <div className="lg:col-span-8 space-y-6">
          <form
            onSubmit={handleSave}
            className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-5"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-neutral-950">Personal Details</h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                Keep your contact and guardian details up to date for SMS and PTM alerts.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label
                  htmlFor="profile-phone"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Student phone
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="block text-xs font-medium text-neutral-700 mb-1.5"
              >
                Email address
              </label>
              <input
                id="profile-email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="profile-guardian"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Parent / Guardian name
                </label>
                <input
                  id="profile-guardian"
                  type="text"
                  value={profile.guardianName}
                  onChange={(e) => setProfile({ ...profile, guardianName: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label
                  htmlFor="profile-guardian-phone"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Guardian phone
                </label>
                <input
                  id="profile-guardian-phone"
                  type="tel"
                  value={profile.guardianPhone}
                  onChange={(e) => setProfile({ ...profile, guardianPhone: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="profile-address"
                className="block text-xs font-medium text-neutral-700 mb-1.5"
              >
                Residential address
              </label>
              <input
                id="profile-address"
                type="text"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1.5">
                {saved && (
                  <>
                    <LuCheck className="w-4 h-4" /> Changes saved
                  </>
                )}
              </span>
              <button
                type="submit"
                className="bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LuSave className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </form>

          {/* Notification Preferences */}
          <section className="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-7 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-neutral-950">Notifications</h3>
              <p className="text-xs text-neutral-500 mt-0.5">
                Choose which updates you’d like to receive.
              </p>
            </div>

            <div className="divide-y divide-neutral-100">
              {[
                { key: 'classReminders', label: 'Class & live lecture reminders' },
                { key: 'assignmentAlerts', label: 'New DPP and assignment deadlines' },
                { key: 'resultUpdates', label: 'Mock test results and rank cards' },
                { key: 'feeReminders', label: 'Upcoming fee installment reminders' },
              ].map((item) => {
                const enabled = prefs[item.key];
                return (
                  <div
                    key={item.key}
                    className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm text-neutral-700">{item.label}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => togglePref(item.key)}
                      className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
                        enabled ? 'bg-neutral-950' : 'bg-neutral-200'
                      }`}
                    >
                      <span
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          enabled ? 'left-5' : 'left-1'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </StudentLayout>
  );
}
