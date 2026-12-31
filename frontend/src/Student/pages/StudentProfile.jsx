import { useState } from 'react';

import StudentLayout from '../components/StudentLayout';
import ProfileForm from '../components/ProfileForm';
import StudentCard from '../components/StudentCard';


export default function StudentProfile() {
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
