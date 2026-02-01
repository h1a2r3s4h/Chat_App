import React from "react";
import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative flex items-center justify-center">
        {/* Glow */}
        <div className="absolute h-16 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 blur-xl opacity-60" />

        {/* Icon spinner */}
        <Loader2 className="h-10 w-10 animate-spin text-blue-400" />
      </div>
    </div>
  );
};

export default Loading;
