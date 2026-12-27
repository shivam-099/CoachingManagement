import FAQ from "../components/FAQ"
import Footer from "../components/Footer"
import Header from "../components/Header"
import TopBar from "../components/TopBar"
import NAV_LINKS from "../data/nav"
import { COURSES } from '../data/Courses';
import { FAQS } from '../data/FAQ';


const FAQPage = () => {
  return (
    <div>
        <TopBar/>
        <Header navLinks={NAV_LINKS}/>
        <FAQ faqs={FAQS}/>
        <Footer courses={COURSES}/>
    </div>
  )
}

export default FAQPage