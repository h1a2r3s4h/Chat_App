import { User } from "@/context/AppContext";
import {
  CornerDownRight,
  CornerUpLeft,
  LogOut,
  Plus,
  Search,
  UserCircle,
  X,
  MessagesSquare,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

interface ChatSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  showAllUsers: boolean;
  setShowAllUsers: (show: boolean | ((prev: boolean) => boolean)) => void;
  users: User[] | null;
  loggedInUser: User | null;
  chats: any[] | null;
  selectedUser: string | null;
  setSelectedUser: (userId: string | null) => void;
  handleLogout: () => void;
  createChat: (user: User) => void;
  onlineUsers: string[];
}

const ChatSidebar = ({
  sidebarOpen,
  setShowAllUsers,
  setSidebarOpen,
  showAllUsers,
  users,
  loggedInUser,
  chats,
  selectedUser,
  setSelectedUser,
  handleLogout,
  createChat,
  onlineUsers,
}: ChatSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <aside
      className={`fixed z-20 sm:static top-0 left-0 h-screen w-80 
      bg-black/80 backdrop-blur-xl border-r border-white/10
      transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      sm:translate-x-0 transition-transform duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="sm:hidden flex justify-end">
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            <X className="w-5 h-5 text-neutral-300" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 shadow-md">
              <MessagesSquare className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">
              {showAllUsers ? "New Chat" : "Messages"}
            </h2>
          </div>

          <button
            onClick={() => setShowAllUsers((prev) => !prev)}
            className={`p-2.5 rounded-lg transition ${
              showAllUsers
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {showAllUsers ? (
              <X className="w-4 h-4 text-white" />
            ) : (
              <Plus className="w-4 h-4 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden px-4 py-3">
        {showAllUsers ? (
          <div className="space-y-4 h-full">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl bg-neutral-900 border border-white/10 pl-10 pr-4 py-3 text-white placeholder-neutral-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
              />
            </div>

            {/* Users list */}
            <div className="space-y-2 overflow-y-auto h-full pb-4">
              {users
                ?.filter(
                  (u) =>
                    u._id !== loggedInUser?._id &&
                    u.name
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase())
                )
                .map((u) => (
                  <button
                    key={u._id}
                    onClick={() => createChat(u)}
                    className="w-full rounded-xl border border-white/10 p-4 text-left transition hover:bg-white/5 hover:border-white/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <UserCircle className="w-6 h-6 text-neutral-300" />
                        {onlineUsers.includes(u._id) && (
                          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-black" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-white truncate">
                          {u.name}
                        </p>
                        <p className="text-xs text-neutral-400">
                          {onlineUsers.includes(u._id) ? "Online" : "Offline"}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        ) : chats && chats.length > 0 ? (
          <div className="space-y-2 overflow-y-auto h-full pb-4">
            {chats.map((chat) => {
              const latestMessage = chat.chat.latestMessage;
              const isSelected = selectedUser === chat.chat._id;
              const isSentByMe = latestMessage?.sender === loggedInUser?._id;
              const unseenCount = chat.chat.unseenCount || 0;

              return (
                <button
                  key={chat.chat._id}
                  onClick={() => {
                    setSelectedUser(chat.chat._id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full rounded-xl p-4 text-left transition ${
                    isSelected
                      ? "bg-gradient-to-r from-blue-600/40 to-cyan-500/30 border border-blue-500/50"
                      : "border border-white/10 hover:bg-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="h-12 w-12 rounded-full bg-neutral-800 flex items-center justify-center">
                        <UserCircle className="w-7 h-7 text-neutral-300" />
                      </div>
                      {onlineUsers.includes(chat.user._id) && (
                        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-black" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-white truncate">
                          {chat.user.name}
                        </p>
                        {unseenCount > 0 && (
                          <span className="min-w-[22px] rounded-full bg-red-600 px-2 text-xs font-bold text-white flex items-center justify-center">
                            {unseenCount > 99 ? "99+" : unseenCount}
                          </span>
                        )}
                      </div>

                      {latestMessage && (
                        <div className="flex items-center gap-2">
                          {isSentByMe ? (
                            <CornerUpLeft size={14} className="text-blue-400" />
                          ) : (
                            <CornerDownRight
                              size={14}
                              className="text-green-400"
                            />
                          )}
                          <p className="text-sm text-neutral-400 truncate">
                            {latestMessage.text}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-neutral-800 p-4">
              <MessagesSquare className="h-8 w-8 text-neutral-400" />
            </div>
            <p className="font-medium text-neutral-300">
              No conversations yet
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Start a new chat to begin messaging
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 p-4 space-y-2">
        <Link
          href="/profile"
          className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-white/5 transition"
        >
          <div className="rounded-lg bg-neutral-800 p-2">
            <UserCircle className="h-4 w-4 text-neutral-300" />
          </div>
          <span className="font-medium text-neutral-300">Profile</span>
        </Link>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-500 hover:bg-red-600 hover:text-white transition"
        >
          <div className="rounded-lg bg-red-600 p-2">
            <LogOut className="h-4 w-4 text-white" />
          </div>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default ChatSidebar;
