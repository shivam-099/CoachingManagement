// import { useState } from 'react';
import { Link } from 'react-router';
import { LuArrowUpRight } from 'react-icons/lu';


const Header = ({ navLinks = [] }) => {

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-neutral-200/70 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
              <Link to="/" className="flex items-center gap-3 shrink-0 group">
                <div className="relative w-9 h-9 rounded-lg bg-neutral-950 text-white font-display font-bold text-sm flex items-center justify-center tracking-wide">
                  OM
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-orange-600 border-2 border-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-neutral-950 tracking-tight leading-none">
                    Om Coaching Center
                  </div>
                  <div className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase mt-0.5">
                    Academic Institute
                  </div>
                </div>
              </Link>
    
              <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-600">
                {navLinks.map((link) => (
                  <a
                    key={link.to}
                    href={link.to}
                    className="hover:text-neutral-950 transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
    
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/contact-us"
                  className="bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-1.5"
                >
                  Enquire <LuArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
    
              
            </div>
    
            
          </header>
  )
}

export default Header