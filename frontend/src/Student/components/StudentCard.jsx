import React, { useState } from 'react'
import { LuGraduationCap, LuMail, LuMapPin, LuPhone } from 'react-icons/lu';

const StudentCard = () => {

    const [profile, setProfile] = useState({
        name: 'Aarav Sharma',
        phone: '+91 98765 43210',
        email: 'aarav.sharma@student.omcoaching.com',
        guardianName: 'Mr. Vivek Sharma',
        guardianPhone: '+91 98765 01234',
        address: 'Sector 4, Central Market, Near Landmark Tower',
    });

  return (
    <div>
        <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-neutral-950 text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
                AS
            </div>
            <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-neutral-950 truncate">
                {profile.name}
                </h2>
                <p className="text-xs text-orange-600 font-semibold mt-0.5">Roll No. OM-26-114</p>
                <p className="text-xs text-neutral-500 mt-0.5">Class 11th · IIT-JEE Batch A</p>
            </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 space-y-5 text-sm text-neutral-700">
            <div className="flex items-center gap-3">
                <LuGraduationCap className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>Session 2026–2027 (Morning Batch)</span>
            </div>
            <div className="flex items-center gap-3">
                <LuPhone className="w-4 h-4 text-neutral-400 shrink-0" />
                <span>{profile.phone}</span>
            </div>
            <div className="flex items-center gap-3">
                <LuMail className="w-4 h-4 text-neutral-400 shrink-0" />
                <span className="truncate">{profile.email}</span>
            </div>
            <div className="flex items-start gap-3">
                <LuMapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <span>{profile.address}</span>
            </div>
            </div>

            <div className="pt-7 border-t border-neutral-100 flex items-center justify-center gap-16">
            <div>
                <div className="font-display text-2xl font-bold text-neutral-950">94%</div>
                <div className="text-[11px] text-neutral-500">Attendance</div>
            </div>
            <div>
                <div className="font-display text-2xl font-bold text-orange-600">#4</div>
                <div className="text-[11px] text-neutral-500">Batch Rank</div>
            </div>
        </div>
    </div>
  )
}

export default StudentCard
