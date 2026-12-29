import React, { useState } from 'react'

const INPUT_CLASS =
  'w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-400 text-sm outline-none focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/5 transition-all';


const EnquireForm = ({onSave}) => {

    const [enquiry_name, setEnquiry_name] = useState("")
    const [number, setNumber] = useState("")
    const [target_class, setTarget_class] = useState("")
    const [message, setMessage] = useState("")
    const saveEnquire = () => {
    try {
        onSave(enquiry_name, number, target_class, message, date);
        alert("Your Enquire is submitted.");
    }
    catch(err) {
        alert("something wents wrong");
    }
    clearForm();
    
    }

    const clearForm = () => {
    setEnquiry_name("");
    setNumber("");
    setTarget_class("");
    setMessage("");
    }
    

  return (
    <div>
        
      <form
        onSubmit={(e) => {
            e.preventDefault();
            setHeroSubmitted(true);
        }}
        className="space-y-4"
        >
        <div>
            <label
            htmlFor="hero-name"
            className="block text-xs font-medium text-neutral-700 mb-1.5"
            >
            Student name
            </label>

            <input id="enquiry_name" value={enquiry_name} onChange={(e) => e.target.value} type="text" required placeholder="Student Full name" className={INPUT_CLASS}/>

        </div>

        <div className="grid grid-cols-2 gap-3">
            <div>
            <label
            htmlFor="hero-phone"
            className="block text-xs font-medium text-neutral-700 mb-1.5"
            >
            Mobile number
            </label>

            <input id="number" value={number} onChange={(e) => e.target.value} type="tel" required pattern="[0-9+\s-]{10,15}" placeholder="10-digit mobile number" className={INPUT_CLASS}/>

        </div>
            <div>
            <label
                htmlFor="hero-class"
                className="block text-xs font-medium text-neutral-700 mb-1.5"
            >
                Class
            </label>

            <input id="target_class" value={target_class} onChange={(e) => e.target.value} type="text" required placeholder="Student Full name" className={INPUT_CLASS}/>

            </div>
        </div>

        <div>
            <label
            htmlFor="hero-phone"
            className="block text-xs font-medium text-neutral-700 mb-1.5"
            >
            Message (optional)
            </label>

            <input id="message" value={message} onChange={(e) => e.target.value} type="tel" required pattern="[0-9+\s-]{10,15}" placeholder="Preferred batch timing or questions..." className={INPUT_CLASS}/>

        </div>

        <button
            type="submit" onClick={saveEnquire}
            className="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-sm py-3 rounded-xl transition-colors mt-1 cursor-pointer"
        >
            Submit Enquire
        </button>
        <p className="text-[11px] text-center text-neutral-400">
            Private &amp; spam-free. We respond within 24 hours.
        </p>
        </form>
    </div>
  )
}

export default EnquireForm
