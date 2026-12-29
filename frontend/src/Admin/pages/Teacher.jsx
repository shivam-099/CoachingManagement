import Sidebar from "../components/Sidebar"
import Teachers from "../components/Teachers"

const Teacher = () => {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <Teachers />
    </div>
  )
}

export default Teacher