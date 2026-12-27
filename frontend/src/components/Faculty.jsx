import { LuStar } from 'react-icons/lu';


const Faculty = ({ faculty, testimonials }) => {
  return (
    <div>
        <section id="faculty" className="bg-white border-t border-neutral-200/70 py-8 lg:py-10">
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
                      {faculty.map((member) => (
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
                      {testimonials.map((item) => (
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
    </div>
  )
}

export default Faculty