import Footer from '../components/Footer';
import { useState } from 'react';
import { COURSES } from '../data/courses';
import AdminHeader from '../components/EnquireHeader';
import AdminStats from '../components/EnquireStats';
import AdminFilter from '../components/EnquireFilter';
import AdminRecord from '../components/EnquireTable';
import AdminDetail from '../components/EnquireDetail';

export default function EnquireRecord() {

  const [courses, setCourses] = useState([]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col ">
      
    <AdminHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-6 space-y-10 lg:pb-20 pb-10">

        < AdminStats />
        < AdminFilter />

        <div className="flex gap-10 flex-col lg:flex-row">

          <AdminRecord />
          <AdminDetail />

        </div>
      </main>

    <Footer courses={COURSES} />
      
    </div>
  );
}
