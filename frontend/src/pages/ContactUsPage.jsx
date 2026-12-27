import Contact from "../components/Contact"
import Footer from "../components/Footer"
import Header from "../components/Header"
import TopBar from "../components/TopBar"
import NAV_LINKS from "../data/nav"
import { COURSES } from '../data/Courses';


const ContactUsPage = () => {
  return (
    <div>
        <TopBar/>
        <Header navLinks={NAV_LINKS}/>
        <Contact/>
        <Footer courses={COURSES}/>
    </div>
  )
}

export default ContactUsPage