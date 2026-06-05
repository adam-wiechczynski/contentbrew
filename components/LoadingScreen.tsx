"use client";

import { useEffect, useState } from "react";
import { LOADING_MESSAGES } from "@/lib/constants";

export default function LoadingScreen() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center py-20 transition-opacity duration-500">
      <div className="mb-8 h-12 w-12 animate-spin rounded-full border-[3px] border-gray-200 border-t-[#e5501d]" />
      <p
        key={messageIndex}
        className="text-center text-base font-medium text-gray-600 transition-opacity duration-300"
      >
        {LOADING_MESSAGES[messageIndex]}
      </p>
    </div>
  );
}
