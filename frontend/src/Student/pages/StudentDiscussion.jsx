import { useState } from 'react';
import { LuCheck, LuChevronDown, LuSend, LuTrash2 } from 'react-icons/lu';
import StudentLayout from '../components/StudentLayout';

const CURRENT_USER = { name: 'Aarav Sharma', initials: 'AS', role: 'Student' };

const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'General'];

const INITIAL_THREADS = [
  {
    id: 1,
    subject: 'Physics',
    author: 'Aarav Sharma',
    initials: 'AS',
    time: '2h ago',
    question: 'Shortcut to check pure rolling without slipping on an inclined plane?',
    answered: true,
    replies: [
      {
        id: 101,
        author: 'Dr. Arvind Mishra',
        role: 'Faculty',
        time: '1h ago',
        text: 'Compute a = g sinθ / (1 + I/mR²) assuming pure rolling, then verify static friction f_req ≤ μ_s N.',
      },
    ],
  },
  {
    id: 2,
    subject: 'Chemistry',
    author: 'Riya Kapoor',
    initials: 'RK',
    time: '5h ago',
    question: 'Why does rearrangement happen in SN1 but not in SN2 reactions? (DPP #16 Q7)',
    answered: false,
    replies: [
      {
        id: 102,
        author: 'Kabir Verma',
        role: 'Student',
        time: '3h ago',
        text: 'SN1 forms a carbocation intermediate where hydride or methyl shifts can stabilize it. SN2 happens in one step.',
      },
    ],
  },
  {
    id: 3,
    subject: 'General',
    author: 'Kabir Verma',
    initials: 'KV',
    time: 'Yesterday',
    question: 'Best subject order to attempt in 3-hour CBT mock tests?',
    answered: true,
    replies: [
      {
        id: 103,
        author: 'Mr. Rajesh Tiwari',
        role: 'Faculty',
        time: 'Yesterday',
        text: 'Start with Chemistry (35–40 min), then Physics (60–65 min), and keep 70–75 min for Maths.',
      },
    ],
  },
];

export default function StudentDiscussion() {
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [activeSubject, setActiveSubject] = useState('All');
  const [openId, setOpenId] = useState(1);

  // New question form
  const [question, setQuestion] = useState('');
  const [subject, setSubject] = useState('Physics');

  // Reply input text per thread
  const [replyText, setReplyText] = useState({});

  const visibleThreads =
    activeSubject === 'All'
      ? threads
      : threads.filter((t) => t.subject === activeSubject);

  const handlePostQuestion = (e) => {
    e.preventDefault();
    const text = question.trim();
    if (!text) return;

    const newThread = {
      id: Date.now(),
      subject,
      author: CURRENT_USER.name,
      initials: CURRENT_USER.initials,
      time: 'Just now',
      question: text,
      answered: false,
      replies: [],
    };

    setThreads((prev) => [newThread, ...prev]);
    setQuestion('');
    setOpenId(newThread.id);
    if (activeSubject !== 'All' && activeSubject !== subject) {
      setActiveSubject('All');
    }
  };

  const handlePostReply = (e, threadId) => {
    e.preventDefault();
    const text = (replyText[threadId] || '').trim();
    if (!text) return;

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              replies: [
                ...thread.replies,
                {
                  id: Date.now(),
                  author: CURRENT_USER.name,
                  role: CURRENT_USER.role,
                  time: 'Just now',
                  text,
                },
              ],
            }
          : thread
      )
    );
    setReplyText((prev) => ({ ...prev, [threadId]: '' }));
  };

  const handleToggleAnswered = (threadId) => {
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId ? { ...thread, answered: !thread.answered } : thread
      )
    );
  };

  const handleDeleteThread = (threadId) => {
    setThreads((prev) => prev.filter((thread) => thread.id !== threadId));
    if (openId === threadId) setOpenId(null);
  };

  return (
    <StudentLayout
      eyebrow="Doubt Forum"
      title="Discussion"
      subtitle="Ask a doubt, reply to classmates, and keep track of solved questions."
      searchPlaceholder="Search doubts..."
    >
      {/* Simple Ask Box */}
      <form
        onSubmit={handlePostQuestion}
        className="bg-white border border-neutral-200 rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <textarea
          rows={2}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a doubt (chapter name, question number, or concept)..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 transition-colors resize-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {SUBJECTS.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubject(sub)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  subject === sub
                    ? 'bg-orange-50 text-orange-700 border-orange-300'
                    : 'bg-white text-neutral-500 border-neutral-200 hover:text-neutral-900'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!question.trim()}
            className="bg-neutral-950 hover:bg-neutral-800 disabled:opacity-40 text-white text-xs font-medium px-5 py-2 rounded-full transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
          >
            <LuSend className="w-3.5 h-3.5" /> Post
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {['All', ...SUBJECTS].map((sub) => {
          const active = activeSubject === sub;
          return (
            <button
              key={sub}
              type="button"
              onClick={() => setActiveSubject(sub)}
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

      {/* Threads List */}
      <section className="bg-white border border-neutral-200 rounded-2xl divide-y divide-neutral-100 overflow-hidden">
        {visibleThreads.length === 0 ? (
          <div className="py-14 px-6 text-center text-sm text-neutral-500">
            No questions under {activeSubject} yet. Post the first one above.
          </div>
        ) : (
          visibleThreads.map((thread) => {
            const isOpen = openId === thread.id;
            const isOwner = thread.author === CURRENT_USER.name;

            return (
              <div key={thread.id}>
                {/* Thread Header Row */}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : thread.id)}
                  className="w-full p-5 sm:p-6 flex items-start justify-between gap-4 text-left hover:bg-neutral-50/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 text-xs font-semibold flex items-center justify-center shrink-0">
                      {thread.initials}
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold text-orange-600">
                          {thread.subject}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                            thread.answered
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-orange-50 text-orange-700 border-orange-200'
                          }`}
                        >
                          {thread.answered ? 'Answered' : 'Open'}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-neutral-950 leading-snug">
                        {thread.question}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {thread.author} · {thread.time} · {thread.replies.length}{' '}
                        {thread.replies.length === 1 ? 'reply' : 'replies'}
                      </p>
                    </div>
                  </div>
                  <LuChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 mt-1 transition-transform ${
                      isOpen ? 'rotate-180 text-neutral-950' : ''
                    }`}
                  />
                </button>

                {/* Expanded Replies & Reply Form */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pl-5 sm:pl-18 space-y-3">
                    {thread.replies.length === 0 ? (
                      <p className="text-xs text-neutral-500 bg-neutral-50 border border-neutral-200/70 rounded-xl p-3.5">
                        No replies yet. Be the first to help or wait for your faculty.
                      </p>
                    ) : (
                      thread.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="bg-neutral-50 border border-neutral-200/70 rounded-xl p-4 space-y-1"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-semibold text-neutral-950">{reply.author}</span>
                            {reply.role === 'Faculty' && (
                              <span className="text-[10px] font-semibold text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">
                                Faculty
                              </span>
                            )}
                            <span className="text-neutral-400">· {reply.time}</span>
                          </div>
                          <p className="text-sm text-neutral-700 leading-relaxed">{reply.text}</p>
                        </div>
                      ))
                    )}

                    {/* Inline Reply Box */}
                    <form
                      onSubmit={(e) => handlePostReply(e, thread.id)}
                      className="flex items-center gap-2 pt-1"
                    >
                      <input
                        type="text"
                        value={replyText[thread.id] || ''}
                        onChange={(e) =>
                          setReplyText((prev) => ({ ...prev, [thread.id]: e.target.value }))
                        }
                        placeholder="Write a reply..."
                        className="flex-1 px-3.5 py-2 rounded-full bg-white border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-900 transition-colors"
                      />
                      <button
                        type="submit"
                        disabled={!(replyText[thread.id] || '').trim()}
                        className="bg-neutral-950 hover:bg-neutral-800 disabled:opacity-40 text-white text-xs font-medium px-4 py-2 rounded-full transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Reply
                      </button>
                    </form>

                    {/* Owner Actions */}
                    {isOwner && (
                      <div className="flex items-center gap-4 pt-1 text-xs">
                        <button
                          type="button"
                          onClick={() => handleToggleAnswered(thread.id)}
                          className="inline-flex items-center gap-1 font-medium text-neutral-600 hover:text-emerald-700 cursor-pointer"
                        >
                          <LuCheck className="w-3.5 h-3.5" />
                          {thread.answered ? 'Reopen' : 'Mark Answered'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteThread(thread.id)}
                          className="inline-flex items-center gap-1 font-medium text-neutral-500 hover:text-red-600 cursor-pointer"
                        >
                          <LuTrash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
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
