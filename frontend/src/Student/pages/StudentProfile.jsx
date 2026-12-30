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
import ProfileForm from '../components/ProfileForm';
import StudentCard from '../components/StudentCard';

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

  return (
    <StudentLayout
      eyebrow="Account"
      title="Student Profile"
      subtitle="Manage your contact details, academic enrollment info, and alerts."
      searchPlaceholder="Search settings..."
    >
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        <aside className="lg:col-span-4 bg-white border border-neutral-200 rounded-2xl p-6 space-y-6">
          <StudentCard />
        </aside>

        
        <div className="lg:col-span-8 space-y-6">
          < ProfileForm />

        </div>
      </div>
    </StudentLayout>
  );
}
