import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';


const FAQ = ({ faqs }) => {
  const [activeFaq, setActiveFaq] = useState(0);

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
              </div>
            </section>
  )
}

export default FAQ