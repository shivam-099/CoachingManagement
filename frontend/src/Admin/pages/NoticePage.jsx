import Notices from "../components/Notices"
import Sidebar from "../components/Sidebar"

const NoticePage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <Notices/>
    </div>
  )
}

export default NoticePage