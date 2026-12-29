import { useState } from 'react';
import { Link } from 'react-router';
import {
  LuChevronDown,
  LuUsers,
  LuBookOpen,
  LuAward,
  LuPhone,
  LuMail,
  LuClock,
  LuArrowRight,
  LuCircleHelp,
} from 'react-icons/lu';

const MORE_FAQS = [
  {
    q: 'Can students attend a free demo class before enrolling?',
    a: 'Yes. We encourage students and parents to attend a free demo class and meet our faculty to experience our teaching methodology before completing admission.',
  },
  {
    q: 'Are scholarships or installment options available for fees?',
    a: 'Yes. Merit-based scholarships are offered through our scholarship assessment test, and flexible fee installment options are available at the admissions desk.',
  },
  {
    q: 'How are student doubts resolved outside regular lectures?',
    a: 'We hold dedicated doubt-clearing sessions and provide one-on-one faculty support after classes so students never fall behind on challenging concepts.',
  },
  {
    q: 'What batch timings are available?',
    a: 'Multiple morning and evening batches are scheduled across weekdays and weekends to accommodate school timings. Contact our team for the latest batch timetable.',
  },
];

const QUICK_HIGHLIGHTS = [
  {
    icon: LuUsers,
    title: 'Small Batches',
    desc: 'Capped at 30–35 students for direct faculty attention.',
  },
  {
    icon: LuBookOpen,
    title: 'Complete Study Material',
    desc: 'Chapter-wise booklets, formula guides, and test series.',
  },
  {
    icon: LuAward,
    title: 'Proven Track Record',
    desc: 'Consistent board toppers, JEE & NEET selections since 2014.',
  },
];

const FAQ = ({ faqs }) => {
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeMoreFaq, setActiveMoreFaq] = useState(null);

  return (
    <section id="faq" className="bg-white border-t border-neutral-200/70 py-8 lg:py-10">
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
                  {faqs.map((faq, index) => {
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

                <div className="mt-12">
                  <div className="mb-6 space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                      Admissions &amp; Support
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950">
                      More helpful answers.
                    </h3>
                  </div>

                  <div className="border-t border-neutral-200 divide-y divide-neutral-200">
                    {MORE_FAQS.map((faq, index) => {
                      const isOpen = activeMoreFaq === index;
                      return (
                        <div key={faq.q}>
                          <button
                            type="button"
                            onClick={() => setActiveMoreFaq(isOpen ? null : index)}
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

                <div className="mt-12 grid sm:grid-cols-3 gap-4">
                  {QUICK_HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 space-y-2.5"
                      >
                        <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200/80 text-neutral-900 flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="text-sm font-semibold text-neutral-950">{item.title}</h4>
                        <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-12 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-600">
                      <LuCircleHelp className="w-4 h-4" />
                      Still have questions?
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-neutral-950">
                      Talk to our academic team.
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-600">
                      <span className="inline-flex items-center gap-1.5">
                        <LuPhone className="w-3.5 h-3.5 text-neutral-900" />
                        +91 98765 43210
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <LuMail className="w-3.5 h-3.5 text-neutral-900" />
                        contact@omcoachingcenter.com
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <LuClock className="w-3.5 h-3.5 text-neutral-900" />
                        Mon – Sun · 8:00 AM – 8:00 PM
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/contact-us"
                    className="bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm px-6 py-3 rounded-full transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    Contact Us <LuArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>
  )
}

export default FAQ