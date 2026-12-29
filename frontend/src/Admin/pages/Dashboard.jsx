import AdminDashboard from "../components/AdminDashboard"
import Sidebar from "../components/Sidebar"

const Dashboard = () => {
  return (
    <div className="flex w-full">
        <Sidebar/>
        <AdminDashboard/>
    </div>
  )
}

export default Dashboard