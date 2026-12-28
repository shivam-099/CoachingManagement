import {  Route, Routes } from 'react-router'
import Home from './pages/Home'
import WhyUsPage from './pages/WhyUsPage'
import CoursePage from './pages/CoursePage'
import ResultsPage from './pages/ResultsPage'
import FacultyPage from './pages/FacultyPage'
import FAQPage from './pages/FAQPage'
import ContactUsPage from './pages/ContactUsPage'
import Admin from './pages/Admin'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/courses" element={<CoursePage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  )
}

export default App
