import { User } from "@/context/AppContext";
import { Menu, UserCircle } from "lucide-react";
import React from "react";

interface ChatHeaderProps {
  user: User | null;
  setSidebarOpen: (open: boolean) => void;
  isTyping: boolean;
  onlineUsers: string[];
}

const ChatHeader = ({
  user,
  setSidebarOpen,
  isTyping,
  onlineUsers,
}: ChatHeaderProps) => {
  const isOnlineUser = user && onlineUsers.includes(user._id);

  return (
    <>
      {/* Mobile menu toggle */}
      <div className="sm:hidden fixed top-4 right-4 z-30">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-xl bg-black/70 backdrop-blur-xl border border-white/10 p-3 hover:bg-white/10 transition"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Chat header */}
      <div className="mb-6 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl p-6 shadow-lg shadow-blue-500/5">
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {/* Avatar */}
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center border border-white/10">
                  <UserCircle className="w-8 h-8 text-neutral-300" />
                </div>

                {/* Online indicator */}
                {isOnlineUser && (
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-black">
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-70"></span>
                  </span>
                )}
              </div>

              {/* User info */}
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl font-bold text-white truncate">
                  {user.name}
                </h2>

                <div className="mt-1 flex items-center gap-2">
                  {isTyping ? (
                    <div className="flex items-center gap-2 text-sm">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                      <span className="font-medium text-blue-400">
                        typing...
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isOnlineUser ? "bg-green-500" : "bg-neutral-500"
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          isOnlineUser
                            ? "text-green-400"
                            : "text-neutral-400"
                        }`}
                      >
                        {isOnlineUser ? "Online" : "Offline"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-neutral-800 flex items-center justify-center border border-white/10">
                <UserCircle className="w-8 h-8 text-neutral-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-neutral-400">
                  Select a conversation
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  Choose a chat from the sidebar to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ChatHeader;
