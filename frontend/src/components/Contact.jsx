import { useState } from 'react';
import { LuMapPin,LuCircleCheck,LuClock,LuMail,LuPhone, LuArrowRight } from 'react-icons/lu';
import EnquireForm from './EnquireForm';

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

  const [contactForm, setContactForm] = useState(EMPTY_FORM);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-white border-t border-neutral-200/70 py-10 ">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex gap-10 lg:gap-32 lg:px-10 flex-col lg:flex-row">
                  <div className="flex-1 lg:col-span-5 space-y-8 ">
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
    
                  <div className="flex-1 lg:col-span-7">
                    <div className="bg-white border border-neutral-200 rounded-2xl p-7 sm:p-9">
                      
                        < EnquireForm onSave={newEnquire} />
                    </div>
                  </div>
                </div>
              </div>
            </section>
  )
}

export default Contact