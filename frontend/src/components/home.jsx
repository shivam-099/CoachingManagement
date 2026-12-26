
import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">
          MyWebsite
        </h1>

        <ul className="flex gap-8 font-medium">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-5">
        <h1 className="text-5xl font-bold text-gray-800">
          Welcome To Our Website
        </h1>

        <p className="text-gray-500 mt-5 text-lg">
          Discover amazing products and services.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
          Get Started
        </button>
      </section>

      {/* Cards Section */}
      <section className="px-10 py-12">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Services
        </h2>

        <div className="grid grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-xl font-bold">Web Design</h3>
            <p className="text-gray-500 mt-3">
              Create beautiful websites.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-xl font-bold">Development</h3>
            <p className="text-gray-500 mt-3">
              Build modern applications.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-xl font-bold">Marketing</h3>
            <p className="text-gray-500 mt-3">
              Grow your business online.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 MyWebsite. All Rights Reserved.</p>
      </footer>

    </div>
  );
};

export default Home;
