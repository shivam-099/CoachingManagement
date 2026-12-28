import {
  LuArrowUpRight,
  LuCalendar,
  LuClock,
  LuDownload,
  LuGraduationCap,
  LuMessageSquare,
  LuPencil,
  LuPhone,
  LuPlus,
  LuSave,
  LuSearch,
  LuTrash2,
} from 'react-icons/lu';
import Footer from '../components/Footer';
import { useState } from 'react';
import { COURSES } from '../data/courses';
import AdminHeader from '../AdminUI/AdminHeader';
import AdminStats from '../AdminUI/AdminStats';
import AdminFilter from '../AdminUI/AdminFilter';
import AdminRecord from '../AdminUI/AdminRecord';
import AdminDetail from '../AdminUI/AdminDetail';

export default function Admin() {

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
