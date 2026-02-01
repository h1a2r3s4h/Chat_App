import { Message } from "@/app/chat/page";
import { User } from "@/context/AppContext";
import React, { useEffect, useMemo, useRef } from "react";
import moment from "moment";
import { Check, CheckCheck, MessagesSquare } from "lucide-react";

interface ChatMessagesProps {
  selectedUser: string | null;
  messages: Message[] | null;
  loggedInUser: User | null;
}

const ChatMessages = ({
  selectedUser,
  messages,
  loggedInUser,
}: ChatMessagesProps) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // seen feature (UNCHANGED)
  const uniqueMessages = useMemo(() => {
    if (!messages) return [];
    const seen = new Set();
    return messages.filter((message) => {
      if (seen.has(message._id)) return false;
      seen.add(message._id);
      return true;
    });
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedUser, uniqueMessages]);

  return (
    <div className="flex-1 overflow-hidden">
      <div className="h-full max-h-[calc(100vh-215px)] overflow-y-auto px-4 py-3 space-y-3 custom-scroll">
        {!selectedUser ? (
          <div className="mt-28 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-neutral-800 p-4">
              <MessagesSquare className="h-8 w-8 text-neutral-400" />
            </div>
            <p className="font-medium text-neutral-300">
              Please select a user
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Choose a conversation to start chatting
            </p>
          </div>
        ) : (
          <>
            {uniqueMessages.map((e, i) => {
              const isSentByMe = e.sender === loggedInUser?._id;
              const uniqueKey = `${e._id}-${i}`;

              return (
                <div
                  key={uniqueKey}
                  className={`flex flex-col gap-1 ${
                    isSentByMe ? "items-end" : "items-start"
                  }`}
                >
                  {/* Message bubble */}
                  <div
                    className={`max-w-sm rounded-2xl px-4 py-2 text-sm shadow-md ${
                      isSentByMe
                        ? "bg-gradient-to-br from-blue-600 to-cyan-500 text-white"
                        : "bg-neutral-800 text-neutral-200 border border-white/10"
                    }`}
                  >
                    {e.messageType === "image" && e.image && (
                      <div className="mb-2 overflow-hidden rounded-xl">
                        <img
                          src={e.image.url}
                          alt="shared image"
                          className="max-w-full h-auto rounded-xl"
                        />
                      </div>
                    )}

                    {e.text && <p className="whitespace-pre-wrap">{e.text}</p>}
                  </div>

                  {/* Meta */}
                  <div
                    className={`flex items-center gap-1 text-xs text-neutral-400 ${
                      isSentByMe ? "flex-row-reverse pr-1" : "pl-1"
                    }`}
                  >
                    <span>
                      {moment(e.createdAt).format("hh:mm A · MMM D")}
                    </span>

                    {isSentByMe && (
                      <div className="ml-1 flex items-center">
                        {e.seen ? (
                          <div className="flex items-center gap-1 text-blue-400">
                            <CheckCheck className="h-3 w-3" />
                            {e.seenAt && (
                              <span>
                                {moment(e.seenAt).format("hh:mm A")}
                              </span>
                            )}
                          </div>
                        ) : (
                          <Check className="h-3 w-3 text-neutral-500" />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </>
        )}
      </div>
    </div>
  );
};

export default ChatMessages;
