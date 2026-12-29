import Footer from "../components/Footer"
import Header from "../components/Header"
import ResultsToppers from "../components/ResultsToppers"
import TopBar from "../components/TopBar"
import NAV_LINKS from "../data/nav"
import { COURSES } from '../data/Courses';
import { TOPPERS } from '../data/Toppers';


const ResultsPage = () => {
  return (
    <div>
        <TopBar/>
        <Header navLinks={NAV_LINKS}/>
        <ResultsToppers toppers={TOPPERS}/>
        <Footer courses={COURSES}/>
    </div>
  )
}

export default ResultsPage