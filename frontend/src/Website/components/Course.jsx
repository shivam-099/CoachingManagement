import { useState } from 'react';
import {
  LuArrowRight,
  LuCheck,
} from 'react-icons/lu';

const COURSE_FILTERS = ['All', 'Foundation', 'Boards', 'IIT-JEE', 'NEET'];


const Course = ({ courses } ) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleCourses =
    activeFilter === 'All'
      ? courses
      : courses.filter((course) => course.category === activeFilter);

  const handleEnquireCourse = (course) => {
    window.alert(`Interested in ${course.title}. Please contact us for batch timings and fees.`);
  };
  return (
    <section id="courses" className="bg-white border-t border-neutral-200/70 py-8 lg:py-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7 lg:mb-12">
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
  )
}

export default Course