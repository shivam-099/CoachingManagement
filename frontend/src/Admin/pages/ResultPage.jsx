import Results from "../components/Results"
import Sidebar from "../components/Sidebar"

const ResultPage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <Results/>
    </div>
  )
}

export default ResultPage