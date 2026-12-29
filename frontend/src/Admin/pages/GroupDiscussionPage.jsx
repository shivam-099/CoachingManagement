import GroupDiscussion from "../components/GroupDiscussion"
import Sidebar from "../components/Sidebar"

const GroupDiscussionPage = () => {
  return (
    <div className="flex min-h-screen w-full">
        <Sidebar/>
        <GroupDiscussion/>
    </div>
  )
}

export default GroupDiscussionPage