import Fees from "../components/Fees"
import Sidebar from "../components/Sidebar"

const FeesPage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <Fees/>
    </div>
  )
}

export default FeesPage