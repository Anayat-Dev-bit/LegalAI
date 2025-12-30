"use client";

import ReactMarkdown from "react-markdown";
import Image from "next/image";
import { Copy, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import {
  copyToClipboard,
  formatDateTime,
} from "@/app/(auth)/dashboard/helpers/chatHelpers";

type Message = {
  id: string | number;
  text: string;
  user?: boolean;
  created_at?: string | Date;
};

interface ChatMessageListProps {
  messages: Message[];
  showTimestamp?: boolean;
  isTyping?: boolean;
}

// --- Loader Animation ---
function LoaderDots() {
  return (
    <div className="flex space-x-2">
      <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" />
      <div
        className="w-2 h-2 rounded-full bg-purple-600 animate-bounce"
        style={{ animationDelay: "150ms" }}
      />
      <div
        className="w-2 h-2 rounded-full bg-purple-600 animate-bounce"
        style={{ animationDelay: "300ms" }}
      />
    </div>
  );
}

export default function ChatMessageList({
  messages,
  showTimestamp,
  isTyping = false,
}: ChatMessageListProps) {
  const [copiedMessageId, setCopiedMessageId] = useState<
    string | number | null
  >(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto mt-3">
      {/* ------------ ALL MESSAGES ------------ */}
      {messages.map((m) => (
        <div
          key={m.id}
          className={`flex items-start gap-4 transition-all duration-500 
            ${
              m.user
                ? "justify-end animate-slideRight"
                : "justify-start animate-slideLeft"
            }
          `}
        >
          {m.user ? (
            <>
              {/* USER ICON */}
              <div className="order-2 bg-purple-100 dark:bg-purple-900/30 rounded-full w-8 h-8 flex items-center justify-center mt-1">
                <Image
                  src="/images/user-avatar.svg"
                  width={16}
                  height={16}
                  alt="User"
                />
              </div>

              {/* USER MESSAGE BOX */}
              <div className="order-1 bg-white dark:bg-gray-800 p-4 max-w-[80%] rounded-lg border shadow-sm break-words whitespace-pre-wrap">
                <p>{m.text}</p>
              </div>
            </>
          ) : (
            <>
              {/* AI ICON */}
              <div className="bg-white dark:bg-gray-100 border rounded-full w-8 h-8 flex items-center justify-center mt-1">
                <Image
                  src="/images/legal-icon.png"
                  width={18}
                  height={18}
                  alt="AI"
                />
              </div>

              {/* AI MESSAGE BOX */}
              <div className="relative bg-white dark:bg-gray-800 p-4 max-w-[80%] rounded-lg border shadow-sm">
                <ReactMarkdown className="prose dark:prose-invert">
                  {m.text}
                </ReactMarkdown>

                <div className="flex justify-between mt-2">
                  {showTimestamp && (
                    <span className="text-xs opacity-60">
                      {formatDateTime(
                        typeof m.created_at === "string"
                          ? m.created_at
                          : m.created_at instanceof Date
                          ? m.created_at.toISOString()
                          : ""
                      )}
                    </span>
                  )}
                  <button
                    onClick={async () => {
                      await copyToClipboard(m.text, m.id, setCopiedMessageId);
                    }}
                    className="text-xs flex gap-1 opacity-60 hover:opacity-100 absolute right-2"
                  >
                    {copiedMessageId === m.id ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}
                    <span className="ml-1">
                      {copiedMessageId === m.id ? "Copied" : "Copy"}
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      {/* ------------ AI TYPING INDICATOR ------------ */}
      {isTyping && (
        <div className="flex items-start gap-4 animate-slideLeft">
          <div className="bg-white dark:bg-gray-100 border rounded-full w-8 h-8 flex items-center justify-center mt-1">
            <Image
              src="/images/legal-icon.png"
              width={18}
              height={18}
              alt="AI"
            />
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 max-w-[80%] rounded-lg border shadow-sm">
            <LoaderDots />
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
