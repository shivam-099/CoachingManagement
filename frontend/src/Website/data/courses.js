import {
  LuAtom,
  LuCalculator,
  LuGraduationCap,
  LuStethoscope,
} from 'react-icons/lu';


export const COURSES = [
    {
        id: 'foundation',
        category: 'Foundation',
        title: 'Foundation Course',
        level: 'Class 8th – 10th',
        duration: '1 / 2 Years',
        description:
          'Strong fundamentals in Mathematics, Science, and English alongside early preparation for NTSE, Olympiads, and Boards.',
        highlights: [
          'NCERT & Olympiad bridge curriculum',
          'Weekly diagnostic quizzes',
          'Monthly parent progress updates',
        ],
        targetClass: 'Class 8th-10th',
        targetExam: 'NTSE / Olympiads',
        icon: LuCalculator,
      },
      {
        id: 'board',
        category: 'Boards',
        title: 'Senior Secondary / Board',
        level: 'Class 11th – 12th',
        duration: '2 Years',
        description:
          'Focused CBSE and State Board preparation across Physics, Chemistry, Mathematics, and Biology with step-marking discipline.',
        highlights: [
          'Structured answer-writing workshops',
          'Past 10-year board paper practice',
          'Full pre-board test series',
        ],
        targetClass: 'Class 12th',
        targetExam: 'Board Exams',
        icon: LuGraduationCap,
      },
      {
        id: 'jee',
        category: 'IIT-JEE',
        title: 'IIT-JEE (Main & Advanced)',
        level: 'Class 11th, 12th & Dropper',
        duration: '1 / 2 Years',
        description:
          'Intensive engineering preparation combining rigorous problem solving, adaptive CBT mock tests, and rank-booster revisions.',
        highlights: [
          'Daily practice sheets with review',
          'CBT-mode full-syllabus mock tests',
          'Dedicated Advanced problem clinics',
        ],
        targetClass: 'Class 11th',
        targetExam: 'IIT-JEE',
        icon: LuAtom,
      },
      {
        id: 'neet',
        category: 'NEET',
        title: 'NEET (UG) Preparation',
        level: 'Class 11th, 12th & Dropper',
        duration: '1 / 2 Years',
        description:
          'Specialized medical entrance track emphasizing line-by-line NCERT Biology mastery, Chemistry drills, and OMR accuracy.',
        highlights: [
          'Complete NCERT assertion-reason drills',
          'High-yield Physics & Chemistry modules',
          'Simulated OMR speed & error analysis',
        ],
        targetClass: 'Class 11th',
        targetExam: 'NEET',
        icon: LuStethoscope,
      },
]