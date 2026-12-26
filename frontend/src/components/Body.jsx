import { useState } from 'react';
import {
  LuArrowRight,
  LuArrowUp,
  LuArrowUpRight,
  LuAtom,
  LuBookOpen,
  LuCalculator,
  LuCheck,
  LuChevronDown,
  LuCircleCheck,
  LuCircleHelp,
  LuClock,
  LuGraduationCap,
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
} from 'react-icons/lu';

const NAV_LINKS = [
  { label: 'Why Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'FAQ', href: '#faq' },
];

const FACULTY = [
  {
    name: 'Dr. Anil Kumar',
    subject: 'Physics',
    qualification: 'M.Sc., Ph.D. in Physics',
    experience: '12+ years',
  },
  {
    name: 'Neha Singh',
    subject: 'Chemistry',
    qualification: 'M.Sc. Chemistry',
    experience: '9+ years',
  },
  {
    name: 'Rahul Verma',
    subject: 'Mathematics',
    qualification: 'M.Tech., Mathematics Educator',
    experience: '10+ years',
  },
  {
    name: 'Pooja Sharma',
    subject: 'Biology',
    qualification: 'M.Sc. Zoology',
    experience: '8+ years',
  },
];

const STATS = [
  { number: '12+', label: 'Years of Excellence' },
  { number: '5,000+', label: 'Students Guided' },
  { number: '96%', label: 'Success Rate' },
  { number: '25+', label: 'Expert Educators' },
];

const COURSES = [
  {
    title: 'Foundation Course (Class 8th – 10th)',
    description:
      'Building strong fundamentals in Mathematics, Science & English. Preparation for NTSE, Olympiads & Board exams.',
    badge: 'School + Competitive',
    duration: '1 Year / 2 Years',
    tags: ['Maths', 'Science', 'NTSE', 'Olympiads'],
    icon: LuCalculator,
  },
  {
    title: 'Senior Secondary / Board (Class 11th – 12th)',
    description:
      'Rigorous curriculum covering CBSE/State Board syllabus for Physics, Chemistry, Mathematics & Biology.',
    badge: 'Board Excellence',
    duration: '2 Years',
    tags: ['Physics', 'Chemistry', 'Maths', 'Biology'],
    icon: LuGraduationCap,
  },
  {
    title: 'IIT-JEE (Main & Advanced)',
    description:
      'Comprehensive coaching with targeted problem-solving, mock tests, and systematic concept clarity for engineering aspirants.',
    badge: 'Engineering Prep',
    duration: '1 / 2 Year Intensive',
    tags: ['JEE Main', 'JEE Advanced', 'Test Series', 'Rankers Batch'],
    icon: LuAtom,
  },
  {
    title: 'NEET (UG) Preparation',
    description:
      'Specialized medical entrance preparation with dedicated Biology modules, NCERT mastery, and full-length simulated tests.',
    badge: 'Medical Prep',
    duration: '1 / 2 Year Intensive',
    tags: ['Biology', 'Chemistry', 'Physics', 'Mock Tests'],
    icon: LuStethoscope,
  },
];

const FEATURES = [
  {
    title: 'Experienced Faculty',
    desc: 'Learn from top educators, IIT/NIT alumni, and subject-matter experts dedicated to student success.',
    icon: LuUsers,
  },
  {
    title: 'Regular Mock Tests',
    desc: 'Weekly chapter-wise tests, monthly review exams, and full-length board/entrance mock tests with detailed analytics.',
    icon: LuTarget,
  },
  {
    title: 'Doubt Clearing Sessions',
    desc: 'Daily dedicated doubt counters and one-on-one sessions to ensure no concept remains unmastered.',
    icon: LuCircleHelp,
  },
  {
    title: 'Updated Study Material',
    desc: 'Comprehensive study booklets, curated question banks, and revision notes tailored to current exam patterns.',
    icon: LuBookOpen,
  },
  {
    title: 'Personalized Performance Tracking',
    desc: 'Continuous progress monitoring with regular parent-teacher meets and individual feedback.',
    icon: LuSparkles,
  },
  {
    title: 'Modern Infrastructure',
    desc: 'Spacious air-conditioned classrooms, fully equipped science labs, and a quiet library space.',
    icon: LuShieldCheck,
  },
];

const TOPPERS = [
  {
    name: 'Rahul Sharma',
    initials: 'RS',
    score: '98.4% (CBSE 12th)',
    exam: 'JEE Main: 99.8 Percentile',
    image:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    year: '2025',
  },
  {
    name: 'Priya Patel',
    initials: 'PP',
    score: 'NEET: 685/720',
    exam: 'AIR 412 (Medical)',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    year: '2025',
  },
  {
    name: 'Amit Verma',
    initials: 'AV',
    score: '97.2% (Class 10th)',
    exam: 'State Rank #4 (NTSE Scholar)',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    year: '2025',
  },
  {
    name: 'Sneha Reddy',
    initials: 'SR',
    score: 'JEE Advanced: AIR 1284',
    exam: 'IIT Roorkee Candidate',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    year: '2024',
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Om Coaching Center transformed my approach to Physics and Maths. The teachers don't just teach for exams; they build genuine understanding. Scoring 98% in Boards wouldn't have been possible without them.",
    author: 'Aman Gupta',
    role: 'Class 12th Topper, IIT-JEE Aspirant',
    stars: 5,
  },
  {
    quote:
      'The personalized attention and regular doubt-clearing sessions made all the difference for my daughter. The faculty is approachable, encouraging, and updates parents consistently.',
    author: 'Mrs. Sunita Deshmukh',
    role: 'Parent of Riya (NEET Batch)',
    stars: 5,
  },
  {
    quote:
      'The mock test series at Om Coaching Center matches the actual exam difficulty perfectly. The detailed analysis helped me pinpoint my weak areas and improve rapidly.',
    author: 'Vikram Malhotra',
    role: 'NTSE Scholar & Class 10th Student',
    stars: 5,
  },
];

const FAQS = [
  {
    q: 'What courses are offered at Om Coaching Center?',
    a: 'We offer Foundation Courses (Classes 8th to 10th), Board Preparation (Classes 11th & 12th Science - Physics, Chemistry, Maths, Biology), and focused entrance coaching for IIT-JEE (Main & Advanced) and NEET (UG).',
  },
  {
    q: 'Do you provide study materials and test series?',
    a: 'Yes, all students receive comprehensive chapter-wise study booklets, formula guides, question banks, and access to regular weekly and monthly test series matching both board and entrance patterns.',
  },
  {
    q: 'Are batch sizes limited?',
    a: 'Yes, we maintain small, optimized batch sizes (typically 30-35 students) to ensure individual attention, personal interaction, and active doubt resolution.',
  },
  {
    q: 'What is your track record in JEE and NEET?',
    a: 'Om Coaching Center has a proud history of producing top district rankers, high board percentages (95%+), and consistent selections into premier IITs, NITs, and government medical colleges year after year.',
  },
  {
    q: 'Can parents track student progress?',
    a: 'Absolutely. We provide an online portal/SMS system for attendance and test results, alongside scheduled Parent-Teacher Meetings (PTMs) to discuss academic growth.',
  },
];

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
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 border border-neutral-200 shrink-0"
    />
  );
}

export default function Body() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const handleInquirySubmit = (event) => {
    event.preventDefault();
    setInquirySubmitted(true);
    event.currentTarget.reset();
  };

  const toggleFaq = (index) => {
    setActiveFaq((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white">
      {/* Subtle Top Utility Strip */}
      <div className="bg-white border-b border-neutral-100 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium text-neutral-700">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
            <span>Admissions Open 2026–27</span>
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
                Empowering Minds · Shaping Futures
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
        {/* Hero Section */}
        <section id="home" className="bg-white pt-16 pb-20 lg:pt-24 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Hero Text */}
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 text-xs font-medium text-neutral-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                  <span>Admissions Open for Batch 2026–2027</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-neutral-950">
                  Your pathway to{' '}
                  <span className="text-orange-600">academic &amp; competitive</span> excellence.
                </h1>

                <p className="text-neutral-600 text-base sm:text-lg max-w-xl leading-relaxed">
                  Structured coaching for IIT-JEE, NEET, Board Exams (CBSE/State), NTSE &amp;
                  Foundation (Class 8–12). Learn from experienced mentors dedicated to your goals.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#contact"
                    className="bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-medium px-7 py-3.5 rounded-full transition-colors inline-flex items-center gap-2"
                  >
                    Book a Free Demo Class <LuArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#courses"
                    className="bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
                  >
                    Explore Courses
                  </a>
                </div>

                <div className="pt-6 border-t border-neutral-100 flex flex-wrap gap-x-8 gap-y-2 text-xs sm:text-sm text-neutral-500 font-medium">
                  <span className="inline-flex items-center gap-2">
                    <LuCheck className="w-4 h-4 text-orange-600" /> 100% Syllabus Covered
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <LuCheck className="w-4 h-4 text-orange-600" /> 1-on-1 Doubt Solving
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <LuCheck className="w-4 h-4 text-orange-600" /> Weekly Mock Assessments
                  </span>
                </div>
              </div>

              {/* Callback Form Card */}
              <div className="lg:col-span-5">
                <div className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.12)] max-w-md mx-auto lg:ml-auto lg:mr-0">
                  <div className="mb-6">
                    <div className="text-xs font-semibold uppercase tracking-widest text-orange-600 mb-1.5">
                      Scholarships Up to 50%
                    </div>
                    <h2 className="font-display text-2xl font-bold text-neutral-950 tracking-tight">
                      Request a Callback
                    </h2>
                    <p className="text-sm text-neutral-500 mt-1">
                      Fill in details, and our educational counselor will call you.
                    </p>
                  </div>

                  <form className="space-y-4" onSubmit={handleInquirySubmit}>
                    <div>
                      <label
                        htmlFor="body-name"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Student Name
                      </label>
                      <input
                        id="body-name"
                        type="text"
                        placeholder="Enter full name"
                        className={INPUT_CLASS}
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="body-phone"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="body-phone"
                        type="tel"
                        placeholder="Enter 10-digit phone number"
                        className={INPUT_CLASS}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="body-class"
                          className="block text-xs font-medium text-neutral-700 mb-1.5"
                        >
                          Target Class
                        </label>
                        <select id="body-class" className={INPUT_CLASS}>
                          <option>Class 8th-10th</option>
                          <option>Class 11th</option>
                          <option>Class 12th</option>
                          <option>Class 12th Pass / Dropper</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="body-exam"
                          className="block text-xs font-medium text-neutral-700 mb-1.5"
                        >
                          Target Exam
                        </label>
                        <select id="body-exam" className={INPUT_CLASS}>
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
                      Submit Inquiry Now
                    </button>
                    <p className="text-[11px] text-center text-neutral-400">
                      We protect your privacy. No spam guaranteed.
                    </p>
                  </form>

                  {inquirySubmitted && (
                    <div
                      role="status"
                      className="mt-4 flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-3 text-xs leading-relaxed text-neutral-700"
                    >
                      <LuCircleCheck className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                      <span>
                        Thank you! Your inquiry has been recorded in this demo. Connect a backend to
                        receive and store real submissions.
                      </span>
                    </div>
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

        {/* Why Choose Us Section */}
        <section id="about" className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-16 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Why Om Coaching Center?
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Designed for exceptional results.
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                We provide more than just lectures—we offer comprehensive guidance, personalized
                mentorship, and test strategies that turn potential into top performance.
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
            <div className="max-w-2xl mb-14 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Our Programs
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Courses designed around your goals.
              </h2>
              <p className="text-neutral-600 text-base">
                Choose a learning path that matches your class, subject requirements, and target
                examination.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {COURSES.map((course) => {
                const Icon = course.icon;
                return (
                  <article
                    key={course.title}
                    className="group flex flex-col bg-white border border-neutral-200/90 hover:border-neutral-400 rounded-2xl p-7 sm:p-8 transition-colors duration-200"
                  >
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200/80 text-neutral-900 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-neutral-500">{course.badge}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-neutral-950 tracking-tight">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                      {course.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-neutral-500">
                      <LuClock className="w-3.5 h-3.5 text-orange-600" />
                      <span>{course.duration}</span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {course.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-neutral-200 px-3 py-1 text-[11px] font-medium text-neutral-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6 border-t border-neutral-100 flex justify-end">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 hover:text-orange-600 transition-colors"
                      >
                        Enquire about this course{' '}
                        <LuArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section id="results" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Student Achievements
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Our student results.
              </h2>
              <p className="text-neutral-600 text-base">A selection of student achievements.</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TOPPERS.map((topper) => (
                <article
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
                      <p className="text-xs text-neutral-500">Batch {topper.year}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-neutral-100">
                    <p className="font-display text-lg font-bold text-neutral-950">
                      {topper.score}
                    </p>
                    <p className="mt-1 text-xs font-medium text-orange-600">{topper.exam}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-8 text-xs text-neutral-400">
              Note: Replace sample names, scores, and photographs with verified student records
              before publishing.
            </p>
          </div>
        </section>

        {/* Faculty Section */}
        <section id="faculty" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Meet the Mentors
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Learn from dedicated educators.
              </h2>
              <p className="text-neutral-600 text-base">
                Experienced subject educators who focus on concepts, practice, and individual
                progress.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FACULTY.map((member) => (
                <article
                  key={member.name}
                  className="bg-white border border-neutral-200/90 rounded-2xl p-6 flex flex-col"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-display font-bold text-sm flex items-center justify-center mb-5">
                    {member.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <h3 className="font-semibold text-base text-neutral-950">{member.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-orange-600">{member.subject}</p>
                  <p className="mt-2 text-xs text-neutral-500">{member.qualification}</p>
                  <p className="mt-auto pt-4 border-t border-neutral-100 text-xs font-medium text-neutral-500">
                    {member.experience} experience
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-8 text-xs text-neutral-400">
              Faculty profiles are sample content. Update them with actual staff details.
            </p>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-14 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Testimonials
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                What students and parents say.
              </h2>
            </div>

            <div className="grid gap-10 md:grid-cols-3 md:gap-8">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between pt-6 border-t border-neutral-200"
                >
                  <div>
                    <div className="mb-4 flex gap-0.5 text-orange-500">
                      {Array.from({ length: item.stars }).map((_, index) => (
                        <LuStar key={index} className="w-3.5 h-3.5 fill-orange-500" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-700">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="mt-6">
                    <p className="text-sm font-semibold text-neutral-950">{item.author}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{item.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>

            <p className="mt-10 text-xs text-neutral-400">
              Use testimonials only with permission and after verifying that they are genuine.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Need Help?
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Frequently asked questions.
              </h2>
            </div>

            <div className="border-t border-neutral-200 divide-y divide-neutral-200">
              {FAQS.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(index)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group"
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
                      <p className="pb-5 text-sm leading-relaxed text-neutral-600 max-w-2xl">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                  Get in Touch
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                  Start your learning journey.
                </h2>
                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-neutral-600">
                  Contact our team to ask about courses, batch schedules, fees, and demo classes.
                  Replace the sample contact details below before publishing.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-100 text-sm text-neutral-600">
                <div className="flex items-center gap-3">
                  <LuPhone className="w-4 h-4 text-neutral-900 shrink-0" />
                  <a
                    className="hover:text-neutral-950 transition-colors"
                    href="tel:+919876543210"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <LuMail className="w-4 h-4 text-neutral-900 shrink-0" />
                  <a
                    className="hover:text-neutral-950 transition-colors"
                    href="mailto:contact@omcoachingcenter.com"
                  >
                    contact@omcoachingcenter.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <LuMapPin className="w-4 h-4 text-neutral-900 shrink-0 mt-1" />
                  <span>Sector 4, Central Market, Landmark Tower</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-9 max-w-lg lg:ml-auto">
                <h3 className="font-display text-2xl font-bold text-neutral-950 tracking-tight">
                  Have a question?
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                  Call or email us using the contact details. The callback form is available at the
                  top of this page.
                </p>
                <a
                  href="tel:+919876543210"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 hover:bg-neutral-800 px-6 py-3 text-sm font-medium text-white transition-colors"
                >
                  Call now <LuPhone className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal White Footer */}
      <footer className="bg-white border-t border-neutral-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-lg bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center">
              OM
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-600 border-2 border-white" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-neutral-950 leading-none">
                Om Coaching Center
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-500">
                Empowering Minds · Shaping Futures
              </p>
            </div>
          </div>

          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Om Coaching Center. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-950 hover:text-orange-600 transition-colors"
          >
            Back to top <LuArrowUp className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
