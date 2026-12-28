import {  Route, Routes } from 'react-router'
import Home from './Website/Home'
import WhyUsPage from './Website/WhyUsPage'
import CoursePage from './Website/CoursePage'
import ResultsPage from './Website/ResultsPage'
import FacultyPage from './Website/FacultyPage'
import FAQPage from './Website/FAQPage'
import ContactUsPage from './Website/ContactUsPage'
import Admin from './Website/EnquireRecord'
import EnquireRecord from './Website/EnquireRecord'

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
        <Route path="/enquire" element={<EnquireRecord />} />
      </Routes>
    </div>
  )
}

export default App
