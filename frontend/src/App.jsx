import { Route, Routes } from 'react-router'
import Home from './Website/Home'
import WhyUsPage from './Website/WhyUsPage'
import CoursePage from './Website/CoursePage'
import ResultsPage from './Website/ResultsPage'
import FacultyPage from './Website/FacultyPage'
import FAQPage from './Website/FAQPage'
import ContactUsPage from './Website/ContactUsPage'
import EnquireRecord from './Website/EnquireRecord'
import StudentDashboard from './Student/pages/StudentDashboard'
import StudentClasses from './Student/pages/StudentClasses'
import StudentAssignment from './Student/pages/StudentAssignment'
import StudentResult from './Student/pages/StudentResult'
import StudentDiscussion from './Student/pages/StudentDiscussion'
import StudentFees from './Student/pages/StudentFees'
import StudentProfile from './Student/pages/StudentProfile'
import TeacherDashboard from './Teacher/pages/TeacherDashboard'
import MyClasses from './Teacher/pages/MyClasses'
import Assignment from './Teacher/pages/Assignment'
import Dashboard from './Admin/pages/Dashboard'
import Teacher from './Admin/pages/Teacher'
import Student from './Admin/pages/Student'
import ClassesPage from './Admin/pages/ClassesPage'
import BatchPage from './Admin/pages/BatchPage'
import AssignmentPage from './Admin/pages/AssignmentPage'
import ResultPage from './Admin/pages/ResultPage'
import NoticePage from './Admin/pages/NoticePage'
import GroupDiscussionPage from './Admin/pages/GroupDiscussionPage'
import FeesPage from './Admin/pages/FeesPage'
import ProfilePage from './Admin/pages/ProfilePage'
import Profile from './Admin/components/Profile'
import TimeTable from './Student/components/TimeTable'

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

        <Route path="/Admin/dashboard" element={<Dashboard/>} />
        <Route path="/Admin/teacher" element={<Teacher/>} />
        <Route path="/Admin/student" element={<Student/>} />
        <Route path="/Admin/classes" element={<ClassesPage/>} />
        <Route path="/Admin/batches" element={<BatchPage/>} />
        <Route path="/Admin/assignments" element={<AssignmentPage/>} />
        <Route path="/Admin/results" element={<ResultPage/>} />
        <Route path="/Admin/notices" element={<NoticePage/>} />
        <Route path="/Admin/group-discussion" element={<GroupDiscussionPage/>} />
        <Route path="/Admin/fees" element={<FeesPage/>} />
        <Route path="/Admin/profile" element={<ProfilePage/>} />



        {/* Teacher Routing */}

        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/classes" element={<MyClasses />} />
        <Route path="/teacher/assignments" element={<Assignment />} />
        <Route path="/teacher/profile" element={<Profile />} />



        {/* Student Routing */}

        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/classes" element={<StudentClasses />} />
        <Route path="/student/assignments" element={<StudentAssignment />} />
        <Route path="/student/results" element={<StudentResult />} />
        <Route path="/student/discussion" element={<StudentDiscussion />} />
        <Route path="/student/fees" element={<StudentFees />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/timetable" element={<TimeTable />} />


      </Routes>
    </div>
  )
}

export default App
