import Footer from '../components/Footer';
import { useState } from 'react';
import { COURSES } from '../data/courses';
import EnquireStats from '../components/EnquireStats';
import EnquireFilter from '../components/EnquireFilter';
import EnquireDetail from '../components/EnquireDetail';
import EnquireHeader from '../components/EnquireHeader';
import EnquireTable from '../components/EnquireTable';

export default function EnquireRecord() {

  const [courses, setCourses] = useState([]);

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col ">
      
    <EnquireHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-6 space-y-10 lg:pb-20 pb-10">

        < EnquireStats />
        < EnquireFilter />

        <div className="flex gap-10 flex-col lg:flex-row">

          < EnquireTable />
          < EnquireDetail />

        </div>
      </main>

    <Footer courses={COURSES} />
      
    </div>
  );
}
