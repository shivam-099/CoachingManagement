import TopBar from "../components/TopBar"
import Header from "../components/Header"
import Hero from "../components/Hero"
import Stats from "../components/Stats"
import NAV_LINKS from "../data/nav"
import Footer from "../components/Footer"
import { COURSES } from '../data/courses';


const Home = () => {

  return (
    <div>
      <TopBar/>
      <Header navLinks={NAV_LINKS}/>
      <Hero />
      <Stats/>
      <Footer courses={COURSES}/>
    </div>
  )
}

export default Home