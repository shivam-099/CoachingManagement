import { useState } from 'react';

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

const AssignmentStat = () => {

const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);
  const [filter, setFilter] = useState('All');

  const counts = assignments.reduce(
    (acc, item) => {
      acc.All += 1;
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    },
    { All: 0, Pending: 0, Submitted: 0, Graded: 0 }
  );

  return (
    <div>
       <section className="border-y border-neutral-200 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            {counts.All}
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Total Assigned</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">
            {counts.Pending}
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Pending</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            {counts.Submitted}
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Submitted</div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-emerald-700">
            {counts.Graded}
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">Graded</div>
        </div>
      </section>
    </div>
  )
}

export default AssignmentStat
