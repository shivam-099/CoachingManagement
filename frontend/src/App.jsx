import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>

        
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>



        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>


      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>
      <h1>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorem repudiandae, impedit harum mollitia qui provident eveniet minima veniam quia fugiat veritatis adipisci cupiditate iure eos quam soluta excepturi alias tempore?</h1>

      <div className="ticks"></div>
      <section id="spacer"></section>
      <footer className="bg-gray-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold text-blue-500">
              MyWebsite
            </h2>
            <p className="text-gray-400 mt-4 leading-7">
              We provide quality services to help
              you grow your business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/about" className="hover:text-white">About</a></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Services
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>Web Development</li>
              <li>Web Design</li>
              <li>Digital Marketing</li>
              <li>SEO</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>Email: info@example.com</li>
              <li>Phone: +91 9876543210</li>
              <li>Location: India</li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">
            © 2026 MyWebsite. All rights reserved.
          </p>

          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="/privacy" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white">
              Terms & Conditions
            </a>
          </div>

        </div>

      </div>
    </footer>
    </>
  )
}

export default App
