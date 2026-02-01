import { Loader2, Paperclip, Send, X } from "lucide-react";
import React, { useState } from "react";

interface MessageInputProps {
  selectedUser: string | null;
  message: string;
  setMessage: (message: string) => void;
  handleMessageSend: (e: any, imageFile?: File | null) => void;
}

const MessageInput = ({
  selectedUser,
  message,
  setMessage,
  handleMessageSend,
}: MessageInputProps) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!message.trim() && !imageFile) return;

    setIsUploading(true);
    await handleMessageSend(e, imageFile);
    setImageFile(null);
    setIsUploading(false);
  };

  if (!selectedUser) return null;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 border-t border-white/10 bg-black/60 backdrop-blur-xl p-3 rounded-b-2xl"
    >
      {/* Image preview */}
      {imageFile && (
        <div className="relative w-fit">
          <img
            src={URL.createObjectURL(imageFile)}
            alt="preview"
            className="h-24 w-24 rounded-xl object-cover border border-white/10"
          />
          <button
            type="button"
            onClick={() => setImageFile(null)}
            className="absolute -top-2 -right-2 rounded-full bg-black p-1 border border-white/10 hover:bg-red-600 transition"
          >
            <X className="h-4 w-4 text-white" />
          </button>
        </div>
      )}

      {/* Input row */}
      <div className="flex items-center gap-2">
        {/* Attachment */}
        <label className="cursor-pointer rounded-xl bg-neutral-800 border border-white/10 p-3 hover:bg-white/5 transition">
          <Paperclip className="h-4 w-4 text-neutral-300" />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file && file.type.startsWith("image/")) {
                setImageFile(file);
              }
            }}
          />
        </label>

        {/* Text input */}
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={imageFile ? "Add a caption..." : "Type a message..."}
          className="flex-1 rounded-xl bg-neutral-900 border border-white/10 px-4 py-3 text-white placeholder-neutral-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
        />

        {/* Send */}
        <button
          type="submit"
          disabled={(!imageFile && !message) || isUploading}
          className="flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 px-4 py-3 text-white transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </button>
      </div>
    </form>
  );
};

export default MessageInput;
