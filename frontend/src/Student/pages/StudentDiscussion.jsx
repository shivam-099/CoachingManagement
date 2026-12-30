import { useState } from 'react';
import { LuChevronDown, LuMessageSquare, LuSend } from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';

const INITIAL_DISCUSSIONS = [
  {
    id: 'dis-1',
    title: 'Shortcut to identify rolling without slipping in inclined plane questions?',
    subject: 'Physics',
    author: 'Aarav Sharma',
    initials: 'AS',
    time: '2 hours ago',
    status: 'Answered',
    replies: [
      {
        author: 'Dr. Arvind Mishra',
        role: 'Physics Faculty',
        text: 'Check static friction first: compute a = g sinθ / (1 + I/mR²) assuming pure rolling, then confirm f_req ≤ μ_s N.',
      },
    ],
  },
  {
    id: 'dis-2',
    title: 'Confusion between SN1 and SN2 rearrangement steps in DPP #16 Q7',
    subject: 'Chemistry',
    author: 'Riya Kapoor',
    initials: 'RK',
    time: '5 hours ago',
    status: 'Open',
    replies: [
      {
        author: 'Kabir Verma',
        role: 'Batchmate',
        text: 'Remember SN1 forms a carbocation intermediate so hydride/methyl shifts happen there, whereas SN2 is concerted.',
      },
    ],
  },
  {
    id: 'dis-3',
    title: 'Best order to attempt Physics vs Maths in 3-hour CBT mock tests?',
    subject: 'General',
    author: 'Kabir Verma',
    initials: 'KV',
    time: 'Yesterday',
    status: 'Answered',
    replies: [
      {
        author: 'Mr. Rajesh Tiwari',
        role: 'Maths Faculty',
        text: 'Start with Chemistry (35–40 min), then Physics (60–65 min), leaving 70–75 min for calculation-heavy Maths problems.',
      },
    ],
  },
];

const STATUS_BADGE = {
  Answered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Open: 'bg-orange-50 text-orange-700 border-orange-200',
};

const SUBJECT_FILTERS = ['All', 'Physics', 'Chemistry', 'Mathematics', 'General'];

export default function StudentDiscussion() {
  const [threads, setThreads] = useState(INITIAL_DISCUSSIONS);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [expandedId, setExpandedId] = useState('dis-1');
  const [questionText, setQuestionText] = useState('');
  const [questionSubject, setQuestionSubject] = useState('Physics');

  const visibleThreads =
    subjectFilter === 'All'
      ? threads
      : threads.filter((item) => item.subject === subjectFilter);

  const handlePost = (e) => {
    e.preventDefault();
    const trimmed = questionText.trim();
    if (!trimmed) return;
    const newThread = {
      id: `dis-${Date.now()}`,
      title: trimmed,
      subject: questionSubject,
      author: 'Aarav Sharma',
      initials: 'AS',
      time: 'Just now',
      status: 'Open',
      replies: [],
    };
    setThreads((prev) => [newThread, ...prev]);
    setQuestionText('');
    setExpandedId(newThread.id);
  };

  return (
    <StudentLayout
      eyebrow="Doubt Forum"
      title="Class Discussion"
      subtitle="Ask subject doubts and learn from mentor and peer explanations."
      searchPlaceholder="Search doubts, chapters..."
    >
      {/* Post New Doubt Card */}
      <form
        onSubmit={handlePost}
        className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-neutral-950">
          <LuMessageSquare className="w-4 h-4 text-orange-600" />
          <span>Post a New Doubt</span>
        </div>
        <textarea
          rows={3}
          required
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder="Describe your question, chapter name, or DPP problem number..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all resize-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <select
            aria-label="Choose subject"
            value={questionSubject}
            onChange={(e) => setQuestionSubject(e.target.value)}
            className="px-4 py-2 rounded-full bg-white border border-neutral-200 text-xs font-medium text-neutral-700 outline-none focus:border-neutral-900 cursor-pointer"
          >
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Mathematics</option>
            <option>General</option>
          </select>
          <button
            type="submit"
            className="bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium px-6 py-2.5 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LuSend className="w-3.5 h-3.5" /> Post Question
          </button>
        </div>
      </form>

      {/* Subject Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {SUBJECT_FILTERS.map((sub) => {
          const active = subjectFilter === sub;
          return (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                active
                  ? 'bg-neutral-950 text-white border-neutral-950'
                  : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      {/* Discussion Threads */}
      <section className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100 overflow-hidden">
        {visibleThreads.length === 0 ? (
          <div className="py-14 px-6 text-center text-sm text-neutral-500">
            No discussions yet under “{subjectFilter}”.
          </div>
        ) : (
          visibleThreads.map((thread) => {
            const isExpanded = expandedId === thread.id;
            return (
              <div key={thread.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : thread.id)}
                  className="w-full p-5 sm:p-6 flex items-start justify-between gap-4 text-left hover:bg-neutral-50/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 text-xs font-semibold flex items-center justify-center shrink-0">
                      {thread.initials}
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold text-orange-600">
                          {thread.subject}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${STATUS_BADGE[thread.status]}`}
                        >
                          {thread.status}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-neutral-950 leading-snug">
                        {thread.title}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {thread.author} · {thread.time} · {thread.replies.length}{' '}
                        {thread.replies.length === 1 ? 'reply' : 'replies'}
                      </p>
                    </div>
                  </div>
                  <LuChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 mt-1 transition-transform ${
                      isExpanded ? 'rotate-180 text-neutral-950' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 pl-16 sm:pl-18 space-y-3">
                    {thread.replies.length === 0 ? (
                      <p className="text-xs text-neutral-500 bg-neutral-50 border border-neutral-200/70 rounded-xl p-3.5">
                        Awaiting mentor response. You’ll be notified once answered.
                      </p>
                    ) : (
                      thread.replies.map((reply, idx) => (
                        <div
                          key={idx}
                          className="bg-neutral-50 border border-neutral-200/70 rounded-xl p-4 space-y-1"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-semibold text-neutral-950">{reply.author}</span>
                            <span className="text-neutral-400">· {reply.role}</span>
                          </div>
                          <p className="text-sm text-neutral-700 leading-relaxed">{reply.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>
    </StudentLayout>
  );
}
