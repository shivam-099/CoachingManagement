import { LuInstagram,LuYoutube,LuFacebook, LuCalculator, LuGraduationCap,LuAtom,LuStethoscope } from 'react-icons/lu';
import { Link } from 'react-router';
import { NAV_LINKS } from '../data/nav';

const Footer = ({ courses = [] }) => {
  return (
    <footer className="bg-white border-t border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-lg bg-neutral-950 text-white font-display font-bold text-xs flex items-center justify-center">
                      OM
                      <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-600 border-2 border-white" />
                    </div>
                    <span className="font-display font-bold text-sm text-neutral-950">
                      Om Coaching Center
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed max-w-xs">
                    Empowering minds and shaping futures since 2014 through disciplined mentorship.
                  </p>
                  <div className="flex items-center gap-2.5 pt-1 text-neutral-500">
                    <a
                      href="#contact"
                      aria-label="Instagram"
                      className="p-2 rounded-lg border border-neutral-200 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                    >
                      <LuInstagram className="w-4 h-4" />
                    </a>
                    <a
                      href="#contact"
                      aria-label="YouTube"
                      className="p-2 rounded-lg border border-neutral-200 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                    >
                      <LuYoutube className="w-4 h-4" />
                    </a>
                    <a
                      href="#contact"
                      aria-label="Facebook"
                      className="p-2 rounded-lg border border-neutral-200 hover:border-neutral-900 hover:text-neutral-950 transition-colors"
                    >
                      <LuFacebook className="w-4 h-4" />
                    </a>
                  </div>
                </div>
    
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-950 mb-4">
                    Navigation
                  </h4>
                  <ul className="space-y-2.5 text-sm text-neutral-500">
                    {NAV_LINKS.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} className="hover:text-neutral-950 transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
    
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-950 mb-4">
                    Programs
                  </h4>
                  <ul className="space-y-2.5 text-sm text-neutral-500">
                    {courses.map((course) => (
                      <li key={course.id}>
                        <button
                          type="button"
                          onClick={() => handleEnquireCourse(course)}
                          className="hover:text-neutral-950 transition-colors text-left cursor-pointer"
                        >
                          {course.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
    
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-950 mb-4">
                    Contact
                  </h4>
                  <ul className="space-y-2.5 text-sm text-neutral-500">
                    <li>Sector 4, Central Market, Landmark Tower</li>
                    <li>+91 98765 43210</li>
                    <li>contact@omcoachingcenter.com</li>
                  </ul>
                </div>
              </div>
    
              <div className="mt-12 pt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
                <p>© 2026 Om Coaching Center. All rights reserved.</p>
                <p>Empowering Minds · Shaping Futures</p>
              </div>
            </div>
          </footer>
  )
}

export default Footer
