import StudentLayout from '../components/StudentLayout';
import ClassStat from '../components/ClassStat';
import TodayClass from '../components/TodayClass';


export default function StudentClasses() {
  return (
    <StudentLayout
      eyebrow="Schedule"
      title="Today's Classes"
      subtitle="Track live lectures, offline classrooms, and your weekly batch plan."
      searchPlaceholder="Search subjects, faculty..."
    >

      < ClassStat />

      <TodayClass />

    </StudentLayout>
  );
}
