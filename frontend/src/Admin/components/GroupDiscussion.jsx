import { useState } from "react";
import {
  MdArrowBack,
  MdDelete,
  MdForum,
  MdInfoOutline,
  MdMoreVert,
  MdPeople,
  MdSearch,
  MdSend,
} from "react-icons/md";

const initialChats = {
  "Class 8": {
    members: 28,
    messages: [
      { id: 1, sender: "Aarav Sharma", initials: "AS", role: "Student", time: "9:10 AM", text: "Sir, can we discuss the chapter 4 exercise in today's class?" },
      { id: 2, sender: "Neha Patel", initials: "NP", role: "Teacher", time: "9:18 AM", text: "Yes, we will solve the important questions after the lesson." },
      { id: 3, sender: "Priya Singh", initials: "PS", role: "Student", time: "9:24 AM", text: "Thank you, ma'am." },
    ],
  },
  "Class 9": {
    members: 32,
    messages: [
      { id: 4, sender: "Rahul Kumar", initials: "RK", role: "Student", time: "10:02 AM", text: "When is the science revision test?" },
      { id: 5, sender: "Amit Kumar", initials: "AK", role: "Teacher", time: "10:08 AM", text: "The revision test will be held on Friday." },
    ],
  },
  "Class 10": {
    members: 36,
    messages: [
      { id: 6, sender: "Ananya Singh", initials: "AS", role: "Student", time: "11:15 AM", text: "Can someone explain the quadratic formula example?" },
      { id: 7, sender: "Ananya Sharma", initials: "AS", role: "Teacher", time: "11:22 AM", text: "I have shared an explanation in the assignment section." },
    ],
  },
  "Class 11": {
    members: 31,
    messages: [
      { id: 8, sender: "Kabir Mehta", initials: "KM", role: "Student", time: "12:30 PM", text: "What are the topics for tomorrow's physics test?" },
    ],
  },
  "Class 12": {
    members: 34,
    messages: [
      { id: 9, sender: "Sana Khan", initials: "SK", role: "Student", time: "1:05 PM", text: "Should we prepare all the organic chemistry reactions?" },
      { id: 10, sender: "Priya Singh", initials: "PS", role: "Teacher", time: "1:12 PM", text: "Prepare the reactions from chapters 1 to 4 for the test." },
    ],
  },
};

const classStyles = {
  "Class 8": "bg-orange-50 text-orange-700",
  "Class 9": "bg-blue-50 text-blue-700",
  "Class 10": "bg-violet-50 text-violet-700",
  "Class 11": "bg-emerald-50 text-emerald-700",
  "Class 12": "bg-pink-50 text-pink-700",
};

const classAccents = {
  "Class 8": "from-orange-50 via-amber-50 to-white",
  "Class 9": "from-sky-50 via-blue-50 to-white",
  "Class 10": "from-violet-50 via-fuchsia-50 to-white",
  "Class 11": "from-emerald-50 via-teal-50 to-white",
  "Class 12": "from-pink-50 via-rose-50 to-white",
};

const GroupDiscussion = () => {
  const [chats, setChats] = useState(initialChats);
  const [selectedClass, setSelectedClass] = useState("Class 8");
  const [searchTerm, setSearchTerm] = useState("");
  const [reply, setReply] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [openMessageMenu, setOpenMessageMenu] = useState(null);
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const classNames = Object.keys(chats).filter((className) =>
    className.toLowerCase().includes(normalizedSearch)
  );
  const currentChat = chats[selectedClass];

  const sendReply = (event) => {
    event.preventDefault();
    const trimmedReply = reply.trim();
    if (!trimmedReply) return;

    setChats((previousChats) => ({
      ...previousChats,
      [selectedClass]: {
        ...previousChats[selectedClass],
        messages: [
          ...previousChats[selectedClass].messages,
          {
            id: Date.now(),
            sender: "Administrator",
            initials: "A",
            role: "Admin",
            time: "Now",
            text: trimmedReply,
          },
        ],
      },
    }));
    setReply("");
  };

  const deleteMessage = (messageId) => {
    setChats((previousChats) => ({
      ...previousChats,
      [selectedClass]: {
        ...previousChats[selectedClass],
        messages: previousChats[selectedClass].messages.filter(
          (message) => message.id !== messageId
        ),
      },
    }));
    setOpenMessageMenu(null);
  };

  const selectClass = (className) => {
    setSelectedClass(className);
    setShowMobileChat(true);
    setShowDetails(false);
  };

  return (
    <main className="min-w-0 flex-1 bg-gradient-to-br from-[#fbfaf8] via-[#faf8f5] to-[#f7f8fa] text-neutral-950">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:py-10">
        <header className="mb-6 overflow-hidden rounded-2xl border border-orange-100 bg-gradient-to-r from-orange-50 via-white to-amber-50 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
                Communication / Group Discussion
              </p>
              <h1 className="font-['Outfit'] text-3xl font-bold tracking-tight sm:text-4xl">
                Class Discussions
              </h1>
              <p className="mt-2 max-w-xl text-sm text-neutral-500">
                Monitor class conversations, support students, and keep every discussion helpful.
              </p>
            </div>
            <div className="flex items-center gap-3 self-start rounded-xl border border-white/80 bg-white/70 px-4 py-3 shadow-sm backdrop-blur sm:self-auto">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <MdPeople />
              </span>
              <div>
                <p className="text-xs font-semibold text-neutral-800">5 class spaces</p>
                <p className="mt-0.5 text-[10px] text-neutral-500">All discussions are active</p>
              </div>
            </div>
          </div>
        </header>

        <section className="overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
          <div className="grid h-[calc(100vh-13rem)] min-h-[560px] grid-cols-1 lg:grid-cols-[280px_1fr]">
            <aside
              className={`flex min-h-0 flex-col border-r border-neutral-200 ${
                showMobileChat ? "hidden lg:flex" : "flex"
              }`}
            >
              <div className="border-b border-neutral-100 bg-gradient-to-b from-neutral-50 to-white p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-neutral-700">Class chats</p>
                  <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-700">
                    {classNames.length}
                  </span>
                </div>
                <label className="mt-3 flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-neutral-400">
                  <MdSearch className="shrink-0 text-lg" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Find a class"
                    aria-label="Search class chats"
                    className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                  />
                </label>
              </div>

              <div className="flex-1 overflow-y-auto p-2">
                {classNames.map((className) => {
                  const chat = chats[className];
                  const lastMessage = chat.messages[chat.messages.length - 1];
                  return (
                    <button
                      type="button"
                      key={className}
                      onClick={() => selectClass(className)}
                      className={`mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${
                        selectedClass === className
                          ? "bg-neutral-950 text-white shadow-lg shadow-neutral-950/10"
                          : "hover:bg-orange-50/70"
                      }`}
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${classStyles[className]}`}>
                        {className.replace("Class ", "C")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{className}</span>
                          <span className={`text-[10px] ${selectedClass === className ? "text-neutral-400" : "text-neutral-400"}`}>
                            {lastMessage?.time}
                          </span>
                        </span>
                        <span className={`mt-1 block truncate text-xs ${selectedClass === className ? "text-neutral-400" : "text-neutral-500"}`}>
                          {lastMessage ? `${lastMessage.sender}: ${lastMessage.text}` : "No messages yet"}
                        </span>
                      </span>
                    </button>
                  );
                })}
                {classNames.length === 0 && (
                  <p className="px-3 py-8 text-center text-sm text-neutral-500">
                    No class chats found.
                  </p>
                )}
              </div>
            </aside>

            <div
              className={`min-h-0 flex-col ${
                showMobileChat ? "flex" : "hidden lg:flex"
              }`}
            >
              <div className={`flex h-16 shrink-0 items-center gap-3 border-b border-neutral-100 bg-gradient-to-r ${classAccents[selectedClass]} px-4 sm:px-5`}>
                <button
                  type="button"
                  onClick={() => setShowMobileChat(false)}
                  aria-label="Back to class chats"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 lg:hidden"
                >
                  <MdArrowBack />
                </button>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${classStyles[selectedClass]}`}>
                  {selectedClass.replace("Class ", "C")}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-['Outfit'] text-base font-semibold">{selectedClass} Discussion</h2>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-neutral-500">
                    <MdPeople aria-hidden="true" />
                    {currentChat.members} members
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDetails((current) => !current)}
                  className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  {showDetails ? "Hide details" : "Active"}
                </button>
              </div>

              {showDetails && (
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/80 bg-white/80 px-4 py-2 text-[11px] text-neutral-500 backdrop-blur sm:px-5">
                  <span>{currentChat.members} members</span>
                  <span>{currentChat.messages.length} messages</span>
                  <span>Admin monitoring enabled</span>
                </div>
              )}

              <div className={`flex-1 overflow-y-auto bg-gradient-to-b ${classAccents[selectedClass]} px-4 py-5 sm:px-6`}>
                {currentChat.messages.length > 0 ? (
                  <div className="space-y-5">
                    {currentChat.messages.map((message) => {
                      const isAdmin = message.role === "Admin";
                      return (
                        <div
                          key={message.id}
                          className={`flex gap-3 ${isAdmin ? "justify-end" : "justify-start"}`}
                        >
                          {!isAdmin && (
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-[10px] font-bold text-neutral-700">
                              {message.initials}
                            </span>
                          )}
                          <div className={`max-w-[82%] sm:max-w-[70%] ${isAdmin ? "text-right" : ""}`}>
                            <div className={`mb-1 flex items-center gap-2 ${isAdmin ? "justify-end" : ""}`}>
                              <span className="text-xs font-semibold text-neutral-800">{message.sender}</span>
                              <span className="text-[10px] text-neutral-400">{message.time}</span>
                              {message.role !== "Admin" && (
                                <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[9px] font-medium text-neutral-500">
                                  {message.role}
                                </span>
                              )}
                            </div>
                            <div className="relative">
                              <div className={`rounded-2xl px-4 py-3 text-left text-sm leading-relaxed shadow-sm ${
                                isAdmin
                                  ? "rounded-tr-md bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-orange-200"
                                  : "rounded-tl-md border border-white bg-white/95 text-neutral-700"
                              }`}>
                                {message.text}
                              </div>
                              <div className={`absolute top-1 ${isAdmin ? "left-[-2.25rem]" : "right-[-2.25rem]"}`}>
                                <button
                                  type="button"
                                  onClick={() => setOpenMessageMenu(openMessageMenu === message.id ? null : message.id)}
                                  aria-label={`Message actions for ${message.sender}`}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                                >
                                  <MdMoreVert />
                                </button>
                                {openMessageMenu === message.id && (
                                  <div className={`absolute top-9 z-10 w-28 overflow-hidden rounded-xl border border-neutral-200 bg-white py-1 shadow-lg ${isAdmin ? "right-0" : "left-0"}`}>
                                    <button
                                      type="button"
                                      onClick={() => deleteMessage(message.id)}
                                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50"
                                    >
                                      <MdDelete />
                                      Delete
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          {isAdmin && (
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">
                              A
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center text-center">
                    <div>
                      <MdForum className="mx-auto text-4xl text-neutral-300" aria-hidden="true" />
                      <p className="mt-3 text-sm font-medium text-neutral-600">No messages yet</p>
                      <p className="mt-1 text-xs text-neutral-400">Start the class discussion.</p>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={sendReply} className="shrink-0 border-t border-neutral-100 bg-white/95 p-3 backdrop-blur sm:p-4">
                <div className="mb-2 flex items-center gap-1.5 px-1 text-[10px] text-neutral-400">
                  <MdInfoOutline />
                  Replying as Administrator
                </div>
                <div className="flex items-end gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-2 shadow-sm focus-within:border-orange-300 focus-within:ring-2 focus-within:ring-orange-100">
                  <textarea
                    value={reply}
                    onChange={(event) => setReply(event.target.value)}
                    placeholder={`Reply to ${selectedClass}...`}
                    aria-label={`Reply to ${selectedClass}`}
                    rows={1}
                    className="max-h-28 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                  />
                  <button
                    type="submit"
                    disabled={!reply.trim()}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md shadow-orange-200 transition-all hover:-translate-y-0.5 hover:from-orange-700 hover:to-amber-600 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:shadow-none"
                    aria-label="Send reply"
                  >
                    <MdSend />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default GroupDiscussion;
