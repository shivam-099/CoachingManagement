import React from 'react'

const Home = () => {
  return (
    <div>
      <div className="min-h-screen bg-white">

        {/* Navbar */}
        <nav className="flex justify-between items-center px-10 py-5 shadow-sm">

          <h1 className="text-2xl font-bold text-blue-900">
            OM <span className="text-blue-600">Coaching</span>
          </h1>

          <div className="hidden md:flex gap-8 text-slate-700 font-medium">
            <a href="#" className="text-blue-700">Home</a>
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#courses" className="hover:text-blue-700">Courses</a>
            <a href="#teachers" className="hover:text-blue-700">Teachers</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </div>

          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-900">
            Login
          </button>

        </nav>

        {/* Hero Section */}
        <section className="bg-blue-50 px-10 py-20">

          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

            <div>

              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                Welcome to OM Coaching Center
              </span>

              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mt-6 leading-tight">
                Build Your Future With
                <span className="text-blue-700"> Quality Education</span>
              </h1>

              <p className="text-slate-600 mt-6 text-lg leading-8">
                Learn from experienced teachers, improve your skills
                and achieve your academic goals with OM Coaching Center.
              </p>

              <div className="flex gap-4 mt-8">

                <button className="bg-blue-700 text-white px-7 py-3 rounded-lg hover:bg-blue-900">
                  Explore Courses
                </button>

                <button className="border border-blue-700 text-blue-700 px-7 py-3 rounded-lg hover:bg-blue-100">
                  Contact Us
                </button>

              </div>

            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900"
                alt="Students learning"
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
            </div>

          </div>

        </section>

        {/* Statistics */}
        <section className="py-14 px-10">

          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            {[
              ["450+", "Happy Students"],
              ["25+", "Expert Teachers"],
              ["12+", "Popular Courses"],
              ["95%", "Student Satisfaction"]
            ].map((item, index) => (

              <div key={index}>
                <h2 className="text-3xl font-bold text-blue-700">
                  {item[0]}
                </h2>
                <p className="text-slate-500 mt-2">{item[1]}</p>
              </div>

            ))}

          </div>

        </section>

        {/* About */}
        <section id="about" className="bg-slate-50 py-20 px-10">

          <div className="max-w-6xl mx-auto text-center">

            <h2 className="text-3xl font-bold text-slate-900">
              About <span className="text-blue-700">OM Coaching</span>
            </h2>

            <p className="text-slate-600 max-w-3xl mx-auto mt-5 leading-8">
              OM Coaching Center is committed to providing quality
              education and helping students build a successful future.
              We focus on practical learning, experienced guidance
              and individual student development.
            </p>

          </div>

        </section>

        {/* Courses */}
        <section id="courses" className="py-20 px-10">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold text-slate-900">
              Our Popular Courses
            </h2>

            <p className="text-slate-500 mt-3">
              Choose the right course for your future.
            </p>

          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

            {[
              ["Python Programming", "Learn Python from basics to advanced."],
              ["Web Development", "Learn HTML, CSS, JavaScript and React."],
              ["Django Development", "Build powerful web applications."]
            ].map((course, index) => (

              <div key={index} className="border border-slate-200 rounded-xl p-7 hover:shadow-xl transition">

                <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center text-2xl font-bold">
                  {index + 1}
                </div>

                <h3 className="text-xl font-bold text-slate-800 mt-5">
                  {course[0]}
                </h3>

                <p className="text-slate-500 mt-3">
                  {course[1]}
                </p>

                <button className="text-blue-700 font-semibold mt-5">
                  Learn More →
                </button>

              </div>

            ))}

          </div>

        </section>

        {/* CTA */}
        <section className="bg-blue-900 text-white text-center py-16 px-6">

          <h2 className="text-3xl font-bold">
            Start Your Learning Journey Today!
          </h2>

          <p className="text-blue-100 mt-4">
            Join OM Coaching Center and build your bright future.
          </p>

          <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold mt-7 hover:bg-blue-100">
            Apply for Admission
          </button>

        </section>

        {/* Footer */}
        <footer id="contact" className="bg-slate-950 text-white px-10 py-10">

          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

            <div>
              <h2 className="text-2xl font-bold">OM Coaching</h2>
              <p className="text-slate-400 mt-4">
                Quality education for a better future.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg">Quick Links</h3>
              <p className="text-slate-400 mt-3">Home</p>
              <p className="text-slate-400 mt-2">Courses</p>
              <p className="text-slate-400 mt-2">About Us</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">Contact Us</h3>
              <p className="text-slate-400 mt-3">Email: info@omcoaching.com</p>
              <p className="text-slate-400 mt-2">Phone: +91 XXXXX XXXXX</p>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
            © 2026 OM Coaching Center. All Rights Reserved.
          </div>

        </footer>

      </div>
    </div>
  )
}

export default Home
