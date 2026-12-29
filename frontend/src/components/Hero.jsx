import { useState } from 'react';
import { LuArrowRight,LuCheck,LuCircleCheck } from 'react-icons/lu';
import EnquireForm from './EnquireForm';

const EMPTY_FORM = {
  name: '',
  phone: '',
  targetClass: 'Class 11th',
  targetExam: 'IIT-JEE',
};

const Hero = () => {

  const [ refresh , setRefresh ] = useState(false)
  const newEnquire = (enquiry_name, number, target_class, message, date) => {
    fetch("http://127.0.0.1:8000/api/enquire/",{
      method : "POST",
      body : JSON.stringify({enquiry_name, number, target_class, message, date}),
      headers : {
        "Content-Type" : "application/json"
      }
    }).then(resp => resp.json()).then(resp => setRefresh(!refresh))
  }


  const [heroForm, setHeroForm] = useState(EMPTY_FORM);
  const [heroSubmitted, setHeroSubmitted] = useState(false);

  return (
    <section id="home" className="bg-white pt-6 pb-20 lg:pt-10 lg:pb-16">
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
                        
                          <EnquireForm onSave={newEnquire} />
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
  )
}

export default Hero