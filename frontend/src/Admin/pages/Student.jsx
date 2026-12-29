import Sidebar from "../components/Sidebar"
import Students from "../components/Students"

const Student = () => {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <Students />
    </div>
  )
}

export default Student