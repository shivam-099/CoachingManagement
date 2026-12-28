import Faculty from "../components/Faculty"
import Footer from "../components/Footer"
import Header from "../components/Header"
import TopBar from "../components/TopBar"
import NAV_LINKS from "../data/nav"
import { COURSES } from '../data/courses';
import {FACULTY} from '../data/Faculty';
import { TESTIMONIALS } from '../data/Testimonials';


const FacultyPage = () => {
  return (
    <div>
      <TopBar/>
        <Header  navLinks={NAV_LINKS}/>
        <Faculty faculty={FACULTY} testimonials={TESTIMONIALS} />
        <Footer courses={COURSES}/>
    </div>
  )
}

export default FacultyPage