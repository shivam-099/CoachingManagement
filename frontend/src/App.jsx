import {  Route, Routes } from 'react-router'
import Home from './Website/Home'
import WhyUsPage from './Website/WhyUsPage'
import CoursePage from './Website/CoursePage'
import ResultsPage from './Website/ResultsPage'
import FacultyPage from './Website/FacultyPage'
import FAQPage from './Website/FAQPage'
import ContactUsPage from './Website/ContactUsPage'
import EnquireRecord from './Website/EnquireRecord'
import StudentDashboard from './Student/StudentDashboard'
import AdminDashboard from './Admin/AdminDashboard'
import TeacherDashboard from './Teacher/pages/TeacherDashboard'
import Assignment from './Teacher/pages/Assignment'

const App = () => {
  return (
    <div>
      <Routes>

        {/* Website Routing */}

        <Route path="/" element={<Home />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/courses" element={<CoursePage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact-us" element={<ContactUsPage />} />
        <Route path="/enquire" element={<EnquireRecord />} />

        {/* Admin Routing */}

        <Route path="/admin/dashboard" element={<AdminDashboard />} />



        {/* Teacher Routing */}

        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/assignments" element={<Assignment />} />



        {/* Student Routing */}

        <Route path="/student/dashboard" element={<StudentDashboard />} />



      </Routes>
    </div>
  )
}

export default App
