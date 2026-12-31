import StudentLayout from '../components/StudentLayout';
import ResultStat from '../components/ResultStat';
import MyResult from '../components/MyResult';


export default function StudentResult() {
  return (
    <StudentLayout
      eyebrow="Performance"
      title="Test Results"
      subtitle="Scores, percentages, and batch ranks across mock and unit exams."
      searchPlaceholder="Search exams, tests..."
    >

      <ResultStat />

      {/* Results History Table */}
      
      <MyResult />
    
    </StudentLayout>
  );
}
