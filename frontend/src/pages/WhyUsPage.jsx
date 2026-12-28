import Footer from "../components/Footer"
import Header from "../components/Header"
import TopBar from "../components/TopBar"
import WhyUs from "../components/WhyUs"
import NAV_LINKS from "../data/nav"
import { COURSES } from '../data/courses';
import {FEATURES} from '../data/Features';

const WhyUsPage = () => {
  return (
    <div>
      <TopBar/>
      <Header navLinks={NAV_LINKS}/>
      <WhyUs features={FEATURES}/>
      <Footer courses={COURSES}/>
    </div>
  )
}

export default WhyUsPage