import React, { useState } from 'react'
import { LuCheck, LuSave } from 'react-icons/lu'

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all';

const ProfileForm = () => {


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
    <div>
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
    </div>
  )
}

export default ProfileForm
