import { useState } from 'react';
import StudentLayout from '../components/StudentLayout';
import AssignmentFilter from '../components/AssignmentFilter';
import AssignmentStat from '../components/AssignmentStat';
import AssignmentList from '../components/AssignmentList';

const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'DPP #18 — Rotational Dynamics Problem Sheet',
    subject: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    due: 'Due Tomorrow · 6:00 PM',
    status: 'Pending',
    marks: '30 Marks',
    description: 'Solve questions 1–20 including numericals on angular momentum conservation.',
  },
  {
    id: 'asg-2',
    title: 'Worksheet 09 — Definite Integrals (JEE Main Level)',
    subject: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    due: 'Due 31 Dec 2026',
    status: 'Pending',
    marks: '40 Marks',
    description: 'Complete King’s property and Leibniz rule exercises before Wednesday’s clinic.',
  },
  {
    id: 'asg-3',
    title: 'NCERT Practice — Named Organic Reactions',
    subject: 'Chemistry',
    teacher: 'Prof. Neha Kulkarni',
    due: 'Submitted 26 Dec 2026',
    status: 'Submitted',
    marks: '25 Marks',
    description: 'Compiled reaction mechanisms with reagents, intermediates, and exceptions.',
  },
  {
    id: 'asg-4',
    title: 'Unit Review — Work, Energy & Power',
    subject: 'Physics',
    teacher: 'Dr. Arvind Mishra',
    due: 'Graded 21 Dec 2026',
    status: 'Graded',
    marks: '28 / 30',
    description: 'Clean derivations. Review Q14 on variable-force spring compression.',
  },
  {
    id: 'asg-5',
    title: 'Chapter Quiz — Matrices & Determinants',
    subject: 'Mathematics',
    teacher: 'Mr. Rajesh Tiwari',
    due: 'Graded 18 Dec 2026',
    status: 'Graded',
    marks: '36 / 40',
    description: 'Strong accuracy on Cramer’s rule. Practice adjoint determinant shortcuts.',
  },
];

export default function StudentAssignment() {
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);

  const counts = assignments.reduce(
    (acc, item) => {
      acc.All += 1;
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    },
    { All: 0, Pending: 0, Submitted: 0, Graded: 0 }
  );

  return (
    <StudentLayout
      eyebrow="Coursework"
      title="Assignments & DPPs"
      subtitle="Review pending practice sheets, submission status, and faculty grades."
      searchPlaceholder="Search assignments, chapters...">

      <AssignmentStat />

      <AssignmentFilter />

      <AssignmentList />

    </StudentLayout>
  );
}

