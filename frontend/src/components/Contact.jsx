import { useState } from 'react';
import { LuMapPin,LuCircleCheck,LuClock,LuMail,LuPhone, LuArrowRight } from 'react-icons/lu';

const EMPTY_FORM = {
  name: '',
  phone: '',
  targetClass: 'Class 11th',
  targetExam: 'IIT-JEE',
  message: '',
};

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all';


const Contact = () => {
      const [contactForm, setContactForm] = useState(EMPTY_FORM);
        const [contactSubmitted, setContactSubmitted] = useState(false);
  return (
    <section id="contact" className="bg-white border-t border-neutral-200/70 py-20 ">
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
  )
}

export default Contact