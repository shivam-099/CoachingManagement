import Batches from "../components/Batches"
import Sidebar from "../components/Sidebar"

const BatchPage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <Batches/>
    </div>
  )
}

export default BatchPage