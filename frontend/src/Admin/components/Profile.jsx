import { useState } from "react";
import {
  MdAlternateEmail,
  MdBadge,
  MdCameraAlt,
  MdCheckCircle,
  MdEdit,
  MdLocationOn,
  MdLock,
  MdPhone,
  MdSave,
  MdSchool,
  MdShield,
  MdWork,
} from "react-icons/md";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Om Kumar",
    role: "Super Administrator",
    email: "admin@omcoachingcenter.com",
    phone: "+91 98765 43210",
    location: "Patna, Bihar",
    employeeId: "OMC-ADMIN-001",
  });

  const updateProfile = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  };

  return (
    <main className="min-w-0 flex-1 bg-[#f7f8fa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
              Account / Profile
            </p>
            <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
              Administrator Profile
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Manage your personal information and account preferences.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsEditing((current) => !current)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 shadow-sm transition-colors hover:bg-neutral-50 sm:self-auto"
          >
            <MdEdit className="text-lg" />
            {isEditing ? "Cancel editing" : "Edit profile"}
          </button>
        </header>

        <section className="mb-6 overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
          <div className="relative h-44 overflow-hidden bg-neutral-950 sm:h-52">
            <img
              src="/src/assets/hero.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-orange-950/70" />
            <div className="absolute inset-0 flex items-end p-5 sm:p-8">
              <div className="text-white">
                <p className="text-[10px] font-bold uppercase tracking-[2px] text-orange-300">
                  Om Coaching Center
                </p>
                <p className="mt-2 font-['Outfit'] text-xl font-semibold sm:text-2xl">
                  Administration workspace
                </p>
              </div>
            </div>
          </div>

          <div className="relative px-5 pb-6 sm:px-8">
            <div className="-mt-14 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="relative">
                <div className="flex h-28 w-28 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-orange-500 to-amber-500 text-3xl font-bold text-white shadow-xl sm:h-32 sm:w-32">
                  OK
                </div>
                <button
                  type="button"
                  aria-label="Change profile image"
                  className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-xl border-2 border-white bg-neutral-950 text-sm text-white shadow-md hover:bg-neutral-800"
                >
                  <MdCameraAlt />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 sm:pb-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <MdCheckCircle />
                  Active account
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                  <MdShield />
                  Super admin
                </span>
              </div>
            </div>

            <div className="mt-5">
              <h2 className="font-['Outfit'] text-2xl font-bold">{profile.name}</h2>
              <p className="mt-1 text-sm text-neutral-500">{profile.role}</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-['Outfit'] text-lg font-semibold">Personal information</h2>
                <p className="mt-1 text-xs text-neutral-500">Basic account and contact details</p>
              </div>
              {isEditing && (
                <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-orange-700">
                  Editing
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <ProfileField
                label="Full name"
                name="name"
                value={profile.name}
                icon={<MdBadge />}
                onChange={updateProfile}
                disabled={!isEditing}
              />
              <ProfileField
                label="Role"
                name="role"
                value={profile.role}
                icon={<MdWork />}
                onChange={updateProfile}
                disabled={!isEditing}
              />
              <ProfileField
                label="Email address"
                name="email"
                value={profile.email}
                icon={<MdAlternateEmail />}
                onChange={updateProfile}
                disabled={!isEditing}
                type="email"
              />
              <ProfileField
                label="Phone number"
                name="phone"
                value={profile.phone}
                icon={<MdPhone />}
                onChange={updateProfile}
                disabled={!isEditing}
                type="tel"
              />
              <ProfileField
                label="Location"
                name="location"
                value={profile.location}
                icon={<MdLocationOn />}
                onChange={updateProfile}
                disabled={!isEditing}
              />
              <ProfileField
                label="Employee ID"
                name="employeeId"
                value={profile.employeeId}
                icon={<MdBadge />}
                onChange={updateProfile}
                disabled
              />
            </div>

            {isEditing && (
              <div className="mt-6 flex justify-end border-t border-neutral-100 pt-5">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  <MdSave />
                  Save changes
                </button>
              </div>
            )}
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
              <h2 className="font-['Outfit'] text-lg font-semibold">Account details</h2>
              <div className="mt-5 space-y-4">
                <DetailRow icon={<MdSchool />} label="Organization" value="Om Coaching Center" />
                <DetailRow icon={<MdBadge />} label="Account ID" value="OMC-ADMIN-001" />
                <DetailRow icon={<MdShield />} label="Access level" value="Full administration" />
                <DetailRow icon={<MdCheckCircle />} label="Last login" value="Today, 8:10 AM" />
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl bg-neutral-950 p-5 text-white sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-xl text-orange-400">
                <MdLock />
              </div>
              <h2 className="mt-5 font-['Outfit'] text-lg font-semibold">Account security</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Keep your account protected with a strong password and current contact information.
              </p>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-orange-50"
              >
                Change password
              </button>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
};

const ProfileField = ({ label, name, value, icon, onChange, disabled, type = "text" }) => (
  <label className="block">
    <span className="mb-2 block text-xs font-semibold text-neutral-600">{label}</span>
    <span className={`flex items-center gap-2 rounded-xl border px-3 py-3 transition-colors ${
      disabled
        ? "border-neutral-100 bg-neutral-50 text-neutral-400"
        : "border-neutral-200 bg-white focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100"
    }`}>
      <span className="shrink-0 text-lg">{icon}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full bg-transparent text-sm text-neutral-900 outline-none disabled:cursor-not-allowed disabled:text-neutral-500"
      />
    </span>
  </label>
);

const DetailRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-3">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">
      {icon}
    </span>
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wider text-neutral-400">{label}</p>
      <p className="mt-0.5 truncate text-sm font-medium text-neutral-700">{value}</p>
    </div>
  </div>
);

export default Profile;
