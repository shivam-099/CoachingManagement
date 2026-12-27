import { LuPhone,LuMail } from 'react-icons/lu';


const TopBar = () => {
  return (
    <div className="bg-white border-b border-neutral-100 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium text-neutral-700">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
            <span>Admissions Open for Batch 2026–27</span>
          </div>
          <div className="hidden sm:flex items-center gap-5">
            <a href="tel:+919876543210" className="inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors">
              <LuPhone className="w-3.5 h-3.5" /> +91 98765 43210
            </a>
            <a href="mailto:contact@omcoachingcenter.com" className="hidden md:inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors">
              <LuMail className="w-3.5 h-3.5" /> contact@omcoachingcenter.com
            </a>
          </div>
        </div>
      </div>
  )
}

export default TopBar