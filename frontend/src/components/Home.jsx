import { useState } from 'react';
import {
  LuArrowRight,
  LuArrowUpRight,
  LuAtom,
  LuBookOpen,
  LuCalculator,
  LuCheck,
  LuChevronDown,
  LuCircleCheck,
  LuCircleHelp,
  LuClock,
  LuFacebook,
  LuGraduationCap,
  LuInstagram,
  LuMail,
  LuMapPin,
  LuMenu,
  LuPhone,
  LuShieldCheck,
  LuSparkles,
  LuStar,
  LuStethoscope,
  LuTarget,
  LuUsers,
  LuX,
  LuYoutube,
} from 'react-icons/lu';

const NAV_LINKS = [
  { label: 'Why Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'FAQ', href: '#faq' },
];

const STATS = [
  { number: '12+', label: 'Years of Excellence' },
  { number: '5,000+', label: 'Students Mentored' },
  { number: '96%', label: 'Board & Exam Success' },
  { number: '25+', label: 'Senior Educators' },
];

const FEATURES = [
  {
    title: 'Experienced Faculty',
    desc: 'Learn from IIT, NIT, and medical alumni who prioritize deep conceptual clarity over rote memorization.',
    icon: LuUsers,
  },
  {
    title: 'Structured Testing',
    desc: 'Weekly chapter assessments and full-length mock exams with clear, actionable performance reports.',
    icon: LuTarget,
  },
  {
    title: 'Dedicated Doubt Support',
    desc: 'Daily one-on-one doubt counters ensure every student moves forward with complete confidence.',
    icon: LuCircleHelp,
  },
  {
    title: 'Curated Study Material',
    desc: 'Concise booklets, graded question banks, and revision notes aligned to the latest exam patterns.',
    icon: LuBookOpen,
  },
  {
    title: 'Personal Tracking',
    desc: 'Small batches of 30–35 students with scheduled parent-teacher reviews and individual guidance.',
    icon: LuSparkles,
  },
  {
    title: 'Calm Learning Campus',
    desc: 'Modern air-conditioned classrooms, smart visual boards, science labs, and a quiet reading room.',
    icon: LuShieldCheck,
  },
];

const COURSES = [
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
];

const COURSE_FILTERS = ['All', 'Foundation', 'Boards', 'IIT-JEE', 'NEET'];

const RESULT_HIGHLIGHTS = [
  { value: '140+', label: 'JEE Main & Adv. Selections' },
  { value: '95+', label: 'NEET (UG) Qualifiers' },
  { value: '80+', label: 'Scored 95%+ in Boards' },
];

const TOPPERS = [
  {
    name: 'Rahul Sharma',
    initials: 'RS',
    score: '98.4%',
    exam: 'CBSE Class 12th',
    detail: 'JEE Main: 99.8 Percentile',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Priya Patel',
    initials: 'PP',
    score: '685 / 720',
    exam: 'NEET (UG)',
    detail: 'All India Rank 412',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Amit Verma',
    initials: 'AV',
    score: '97.2%',
    exam: 'Class 10th Boards',
    detail: 'State Rank #4 · NTSE Scholar',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Sneha Reddy',
    initials: 'SR',
    score: 'AIR 1284',
    exam: 'JEE Advanced',
    detail: 'IIT Roorkee Select',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
  },
];

const FACULTY = [
  {
    name: 'Dr. Arvind Mishra',
    initials: 'AM',
    role: 'Physics · HOD',
    credentials: 'Ph.D., Ex-IIT Kanpur',
    experience: '14+ years',
    focus: 'Mechanics, Electrodynamics & JEE Advanced',
  },
  {
    name: 'Prof. Neha Kulkarni',
    initials: 'NK',
    role: 'Chemistry · HOD',
    credentials: 'M.Sc., NIT Trichy',
    experience: '11+ years',
    focus: 'Organic Mechanisms & NCERT Inorganic',
  },
  {
    name: 'Mr. Rajesh Tiwari',
    initials: 'RT',
    role: 'Mathematics · HOD',
    credentials: 'B.Tech, IIT Delhi',
    experience: '13+ years',
    focus: 'Calculus, Geometry & Olympiads',
  },
  {
    name: 'Dr. Kavita Nair',
    initials: 'KN',
    role: 'Biology · HOD',
    credentials: 'MBBS, Gold Medalist',
    experience: '10+ years',
    focus: 'Physiology, Genetics & NEET Revision',
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Om Coaching Center transformed my approach to Physics and Maths. The faculty builds genuine understanding instead of shortcuts. Scoring 98% in Boards wouldn't have been possible without them.",
    author: 'Aman Gupta',
    role: 'Class 12th Topper · IIT-JEE Aspirant',
  },
  {
    quote:
      'The personal attention and regular doubt-clearing sessions made all the difference for my daughter. Teachers are calm, approachable, and keep parents updated at every step.',
    author: 'Mrs. Sunita Deshmukh',
    role: 'Parent of Riya · NEET Batch',
  },
  {
    quote:
      'The mock test series matches actual exam difficulty remarkably well. Weekly analysis helped me spot weak chapters early and improve consistently.',
    author: 'Vikram Malhotra',
    role: 'NTSE Scholar · Class 10th',
  },
];

const FAQS = [
  {
    q: 'What courses are offered at Om Coaching Center?',
    a: 'We offer Foundation Courses (Classes 8th to 10th), Board Preparation (Classes 11th & 12th Science — Physics, Chemistry, Maths, Biology), and entrance coaching for IIT-JEE (Main & Advanced) and NEET (UG).',
  },
  {
    q: 'Do you provide study materials and test series?',
    a: 'Yes. Enrolled students receive chapter-wise study booklets, formula guides, curated question banks, and regular weekly and monthly tests modeled on board and entrance patterns.',
  },
  {
    q: 'Are batch sizes limited?',
    a: 'Yes. We intentionally cap batches at 30–35 students so every student receives direct faculty attention and active doubt resolution.',
  },
  {
    q: 'What is your track record in JEE and NEET?',
    a: 'Over the past decade, we have consistently mentored district rankers, 95%+ board scorers, and selections into IITs, NITs, and government medical colleges.',
  },
  {
    q: 'How can parents track student progress?',
    a: 'Parents receive attendance and test updates via our portal and SMS alerts, along with scheduled Parent-Teacher Meetings to review academic growth.',
  },
];

const EMPTY_FORM = {
  name: '',
  phone: '',
  targetClass: 'Class 11th',
  targetExam: 'IIT-JEE',
  message: '',
};

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all';

function TopperAvatar({ image, name, initials }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-14 h-14 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-neutral-800 font-semibold text-sm shrink-0">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={name}
      onError={() => setFailed(true)}
      className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 border border-neutral-200 shrink-0"
    />
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeFaq, setActiveFaq] = useState(0);
  const [heroForm, setHeroForm] = useState(EMPTY_FORM);
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState(EMPTY_FORM);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const visibleCourses =
    activeFilter === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === activeFilter);

  const handleEnquireCourse = (course) => {
    setContactForm((prev) => ({
      ...prev,
      targetClass: course.targetClass,
      targetExam: course.targetExam,
      message: `Interested in ${course.title} (${course.level}). Please share batch timings and fee details.`,
    }));
    setContactSubmitted(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* Subtle Top Utility Strip */}
      <div className="bg-white border-b border-neutral-100 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium text-neutral-700">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
            <span>Admissions Open for Batch 2026–27</span>
          </div>
          <div className="hidden sm:flex items-center gap-5">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
            >
              <LuPhone className="w-3.5 h-3.5" /> +91 98765 43210
            </a>
            <a
              href="mailto:contact@omcoachingcenter.com"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
            >
              <LuMail className="w-3.5 h-3.5" /> contact@omcoachingcenter.com
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Sticky Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-neutral-200/70 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-9 h-9 rounded-lg bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center tracking-wide">
              OM
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-orange-600 border-2 border-white" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-neutral-950 tracking-tight leading-none">
                Om Coaching Center
              </div>
              <div className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase mt-0.5">
                Academic Institute
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-600">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-neutral-950 transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-1.5"
            >
              Enquire <LuArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors"
          >
            {isMenuOpen ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="block text-center bg-neutral-950 text-white text-sm font-medium py-3 rounded-full hover:bg-neutral-800 transition-colors"
              >
                Enquire Now
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section — Pure White Editorial Split */}
        <section id="home" className="bg-white pt-16 pb-20 lg:pt-24 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 text-xs font-medium text-neutral-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                  <span>Classes 8–12 · Boards · IIT-JEE · NEET</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-neutral-950">
                  Thoughtful mentorship for{' '}
                  <span className="text-orange-600">academic excellence.</span>
                </h1>

                <p className="text-neutral-600 text-base sm:text-lg max-w-xl leading-relaxed">
                  Calm, focused classroom coaching designed to build deep conceptual clarity,
                  consistent habits, and top results in Board exams, IIT-JEE, NEET, and Olympiads.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#contact"
                    className="bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-medium px-7 py-3.5 rounded-full transition-colors inline-flex items-center gap-2"
                  >
                    Book a Free Demo <LuArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#courses"
                    className="bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
                  >
                    Explore Programs
                  </a>
                </div>

                <div className="pt-6 border-t border-neutral-100 flex flex-wrap gap-x-8 gap-y-2 text-xs sm:text-sm text-neutral-500 font-medium">
                  <span className="inline-flex items-center gap-2">
                    <LuCheck className="w-4 h-4 text-orange-600" /> Small batches (30–35)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <LuCheck className="w-4 h-4 text-orange-600" /> Weekly mock assessments
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <LuCheck className="w-4 h-4 text-orange-600" /> 1-on-1 doubt support
                  </span>
                </div>
              </div>

              {/* Right Minimal Callback Card */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.12)] max-w-md mx-auto lg:ml-auto lg:mr-0">
                  {heroSubmitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-12 h-12 mx-auto rounded-full bg-neutral-950 text-white flex items-center justify-center">
                        <LuCircleCheck className="w-6 h-6" />
                      </div>
                      <h2 className="font-display text-xl font-semibold text-neutral-950">
                        Request received
                      </h2>
                      <p className="text-sm text-neutral-600 max-w-xs mx-auto leading-relaxed">
                        Thank you, <span className="font-medium text-neutral-900">{heroForm.name}</span>.
                        Our counselor will contact you regarding{' '}
                        <span className="font-medium text-neutral-900">{heroForm.targetExam}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setHeroForm(EMPTY_FORM);
                          setHeroSubmitted(false);
                        }}
                        className="text-xs font-medium text-neutral-900 underline underline-offset-4 hover:text-orange-600 cursor-pointer"
                      >
                        Submit another request
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="mb-6">
                        <div className="text-xs font-semibold uppercase tracking-widest text-orange-600 mb-1.5">
                          Free Counseling
                        </div>
                        <h2 className="font-display text-2xl font-bold text-neutral-950 tracking-tight">
                          Request a callback
                        </h2>
                        <p className="text-sm text-neutral-500 mt-1">
                          Merit scholarships available up to 50%.
                        </p>
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setHeroSubmitted(true);
                        }}
                        className="space-y-4"
                      >
                        <div>
                          <label
                            htmlFor="hero-name"
                            className="block text-xs font-medium text-neutral-700 mb-1.5"
                          >
                            Student name
                          </label>
                          <input
                            id="hero-name"
                            type="text"
                            required
                            value={heroForm.name}
                            onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                            placeholder="Full name"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="hero-phone"
                            className="block text-xs font-medium text-neutral-700 mb-1.5"
                          >
                            Mobile number
                          </label>
                          <input
                            id="hero-phone"
                            type="tel"
                            required
                            pattern="[0-9+\s-]{10,15}"
                            value={heroForm.phone}
                            onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
                            placeholder="10-digit mobile number"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="hero-class"
                              className="block text-xs font-medium text-neutral-700 mb-1.5"
                            >
                              Class
                            </label>
                            <select
                              id="hero-class"
                              value={heroForm.targetClass}
                              onChange={(e) =>
                                setHeroForm({ ...heroForm, targetClass: e.target.value })
                              }
                              className={INPUT_CLASS}
                            >
                              <option>Class 8th-10th</option>
                              <option>Class 11th</option>
                              <option>Class 12th</option>
                              <option>Class 12th Pass / Dropper</option>
                            </select>
                          </div>
                          <div>
                            <label
                              htmlFor="hero-exam"
                              className="block text-xs font-medium text-neutral-700 mb-1.5"
                            >
                              Target exam
                            </label>
                            <select
                              id="hero-exam"
                              value={heroForm.targetExam}
                              onChange={(e) =>
                                setHeroForm({ ...heroForm, targetExam: e.target.value })
                              }
                              className={INPUT_CLASS}
                            >
                              <option>Board Exams</option>
                              <option>IIT-JEE</option>
                              <option>NEET</option>
                              <option>NTSE / Olympiads</option>
                            </select>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm py-3 rounded-xl transition-colors mt-1 cursor-pointer"
                        >
                          Request Callback
                        </button>
                        <p className="text-[11px] text-center text-neutral-400">
                          Private &amp; spam-free. We respond within 24 hours.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Hairline Stats Strip */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-y border-neutral-200 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="about" className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-16 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Why Choose Us
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Built around discipline, clarity, and care.
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                Every detail of our academic system is kept purposefully focused so students learn
                better with less noise.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200/80 text-neutral-900 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-neutral-950">{feature.title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Courses Section */}
        <section id="courses" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-xl space-y-3">
                <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                  Programs
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                  Structured tracks for every goal.
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {COURSE_FILTERS.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-neutral-950 text-white border-neutral-950'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {visibleCourses.map((course) => {
                const Icon = course.icon;
                return (
                  <article
                    key={course.id}
                    className="group flex flex-col bg-white border border-neutral-200/90 hover:border-neutral-400 rounded-2xl p-7 sm:p-8 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200/80 text-neutral-900 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-neutral-500">
                        {course.level} · {course.duration}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-neutral-950 tracking-tight">
                      {course.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mt-2.5">
                      {course.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-neutral-100 pt-5">
                      {course.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                          <LuCheck className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7 flex items-center justify-between">
                      <span className="text-xs text-neutral-400 font-medium">
                        Morning &amp; Evening Batches
                      </span>
                      <button
                        type="button"
                        onClick={() => handleEnquireCourse(course)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 hover:text-orange-600 transition-colors cursor-pointer"
                      >
                        Enquire <LuArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Results & Toppers */}
        <section id="results" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div className="max-w-xl space-y-3">
                <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                  Results
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                  Consistent outcomes, year after year.
                </h2>
              </div>

              <div className="flex flex-wrap gap-8 lg:gap-10">
                {RESULT_HIGHLIGHTS.map((item) => (
                  <div key={item.label}>
                    <div className="font-display text-2xl font-bold text-neutral-950">
                      {item.value}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TOPPERS.map((topper) => (
                <div
                  key={topper.name}
                  className="group bg-white border border-neutral-200/90 hover:border-neutral-400 rounded-2xl p-6 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3.5 mb-6">
                    <TopperAvatar
                      image={topper.image}
                      name={topper.name}
                      initials={topper.initials}
                    />
                    <div>
                      <h3 className="font-semibold text-sm text-neutral-950">{topper.name}</h3>
                      <p className="text-xs text-neutral-500">
                        {topper.exam} · {topper.year}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-100">
                    <div className="font-display text-2xl font-bold text-neutral-950">
                      {topper.score}
                    </div>
                    <div className="text-xs text-orange-600 font-medium mt-1">{topper.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Faculty */}
        <section id="faculty" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Faculty
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Led by experienced department heads.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FACULTY.map((member) => (
                <div
                  key={member.name}
                  className="bg-white border border-neutral-200/90 rounded-2xl p-6 flex flex-col"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-display font-bold text-sm flex items-center justify-center mb-5">
                    {member.initials}
                  </div>
                  <h3 className="font-semibold text-base text-neutral-950">{member.name}</h3>
                  <div className="text-xs font-medium text-orange-600 mt-0.5">{member.role}</div>
                  <div className="text-xs text-neutral-500 mt-2">{member.credentials}</div>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-3">{member.focus}</p>
                  <div className="mt-auto pt-4 border-t border-neutral-100 text-xs font-medium text-neutral-500">
                    {member.experience} teaching experience
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-14 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Testimonials
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Trusted by students and families.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10 md:gap-8">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between pt-6 border-t border-neutral-200"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-orange-500 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <LuStar key={i} className="w-3.5 h-3.5 fill-orange-500" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="mt-6">
                    <div className="text-sm font-semibold text-neutral-950">{item.author}</div>
                    <div className="text-xs text-neutral-500 mt-0.5">{item.role}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ — Classic Minimal Divider Accordion */}
        <section id="faq" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                FAQ
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Common questions.
              </h2>
            </div>

            <div className="border-t border-neutral-200 divide-y divide-neutral-200">
              {FAQS.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-medium text-neutral-950 group-hover:text-orange-600 transition-colors">
                        {faq.q}
                      </span>
                      <LuChevronDown
                        className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-neutral-950' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-neutral-600 leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact & Admission Inquiry */}
        <section id="contact" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                    Admissions
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                    Visit our campus or book a free demo class.
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                    Speak directly with our academic team for batch schedules, fee details, and
                    scholarship assessment dates.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-neutral-100 text-sm text-neutral-600">
                  <div className="flex items-start gap-3">
                    <LuMapPin className="w-4 h-4 text-neutral-900 shrink-0 mt-1" />
                    <span>Sector 4, Central Market, Landmark Tower, 2nd &amp; 3rd Floor</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <LuPhone className="w-4 h-4 text-neutral-900 shrink-0" />
                    <span>+91 98765 43210 / +91 98765 01234</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <LuMail className="w-4 h-4 text-neutral-900 shrink-0" />
                    <span>contact@omcoachingcenter.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <LuClock className="w-4 h-4 text-neutral-900 shrink-0" />
                    <span>Mon – Sun · 8:00 AM – 8:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-9">
                  {contactSubmitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-12 h-12 mx-auto rounded-full bg-neutral-950 text-white flex items-center justify-center">
                        <LuCircleCheck className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-neutral-950">
                        Inquiry submitted
                      </h3>
                      <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                        Thank you,{' '}
                        <span className="font-medium text-neutral-900">{contactForm.name}</span>. We
                        will reach out at{' '}
                        <span className="font-medium text-neutral-900">{contactForm.phone}</span>{' '}
                        with demo class and batch details.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactForm(EMPTY_FORM);
                          setContactSubmitted(false);
                        }}
                        className="text-sm font-medium text-neutral-950 underline underline-offset-4 hover:text-orange-600 cursor-pointer"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setContactSubmitted(true);
                      }}
                      className="space-y-4"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-neutral-700 mb-1.5"
                          >
                            Student name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={contactForm.name}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, name: e.target.value })
                            }
                            placeholder="Full name"
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-xs font-medium text-neutral-700 mb-1.5"
                          >
                            Phone number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            pattern="[0-9+\s-]{10,15}"
                            value={contactForm.phone}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, phone: e.target.value })
                            }
                            placeholder="10-digit mobile number"
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-class"
                            className="block text-xs font-medium text-neutral-700 mb-1.5"
                          >
                            Target class
                          </label>
                          <select
                            id="contact-class"
                            value={contactForm.targetClass}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, targetClass: e.target.value })
                            }
                            className={INPUT_CLASS}
                          >
                            <option>Class 8th-10th</option>
                            <option>Class 11th</option>
                            <option>Class 12th</option>
                            <option>Class 12th Pass / Dropper</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="contact-exam"
                            className="block text-xs font-medium text-neutral-700 mb-1.5"
                          >
                            Target exam
                          </label>
                          <select
                            id="contact-exam"
                            value={contactForm.targetExam}
                            onChange={(e) =>
                              setContactForm({ ...contactForm, targetExam: e.target.value })
                            }
                            className={INPUT_CLASS}
                          >
                            <option>Board Exams</option>
                            <option>IIT-JEE</option>
                            <option>NEET</option>
                            <option>NTSE / Olympiads</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-neutral-700 mb-1.5"
                        >
                          Message (optional)
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={contactForm.message}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, message: e.target.value })
                          }
                          placeholder="Preferred batch timing or questions..."
                          className={`${INPUT_CLASS} resize-none`}
                        />
                      </div>

                      <button
                        type="submit"
                        className="bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm px-7 py-3 rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        Submit Inquiry <LuArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal White Footer */}
      <footer className="bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-lg bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center">
                  OM
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-600 border-2 border-white" />
                </div>
                <span className="font-display font-bold text-sm text-neutral-950">
                  Om Coaching Center
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-xs">
                Empowering minds and shaping futures since 2014 through disciplined mentorship.
              </p>
              <div className="flex items-center gap-2.5 pt-1 text-neutral-500">
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="p-2 rounded-lg border border-neutral-200 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                >
                  <LuInstagram className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="YouTube"
                  className="p-2 rounded-lg border border-neutral-200 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                >
                  <LuYoutube className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="p-2 rounded-lg border border-neutral-200 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                >
                  <LuFacebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-950 mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-500">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-neutral-950 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-950 mb-4">
                Programs
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-500">
                {COURSES.map((course) => (
                  <li key={course.id}>
                    <button
                      type="button"
                      onClick={() => handleEnquireCourse(course)}
                      className="hover:text-neutral-950 transition-colors text-left cursor-pointer"
                    >
                      {course.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-950 mb-4">
                Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-neutral-500">
                <li>Sector 4, Central Market, Landmark Tower</li>
                <li>+91 98765 43210</li>
                <li>contact@omcoachingcenter.com</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
            <p>© 2026 Om Coaching Center. All rights reserved.</p>
            <p>Empowering Minds · Shaping Futures</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
