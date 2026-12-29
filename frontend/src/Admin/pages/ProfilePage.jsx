import Profile from "../components/Profile"
import Sidebar from "../components/Sidebar"

const ProfilePage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <Profile/>
    </div>
  )
}

export default ProfilePage