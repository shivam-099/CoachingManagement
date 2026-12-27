import Course from "../components/Course"
import Footer from "../components/Footer"
import Header from "../components/Header"
import TopBar from "../components/TopBar"
import NAV_LINKS from "../data/nav"
import { COURSES } from '../data/Courses';


const CoursePage = () => {
  return (
    <div>
      <TopBar/>
      <Header navLinks={NAV_LINKS}/>
      <Course courses={COURSES}/>
      <Footer courses={COURSES}/>
    </div>
  )
}

export default CoursePage