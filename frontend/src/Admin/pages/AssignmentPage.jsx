import Assignment from "../components/Assignment"
import Sidebar from "../components/Sidebar"

const AssignmentPage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <Assignment/>
    </div>
  )
}

export default AssignmentPage