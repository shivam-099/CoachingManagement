import StudentLayout from '../components/StudentLayout';
import DashboardStat from '../components/DashboardStat';
import FeeStatus from '../components/FeeStatus';
import TodayClass from '../components/TodayClass';
import DueAssignment from '../components/DueAssignment';


export default function StudentDashboard() {
  return (
    <StudentLayout
      eyebrow="Student Portal"
      title="Welcome back, Aarav"
      subtitle="Class 11th · IIT-JEE Morning Batch A · Roll No. OM-26-114"
    >
      <DashboardStat />

      <div className="grid lg:grid-cols-12 gap-6 items-start">
  
        <TodayClass />

      
        <div className="lg:col-span-5 space-y-6">

          <DueAssignment />

          <FeeStatus />

        </div>
      </div>

    </StudentLayout>
  );
}
