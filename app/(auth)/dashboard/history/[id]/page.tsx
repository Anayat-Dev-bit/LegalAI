"use client";

import useWebSocketChat from "@/components/Chat/useWebSocketChat";
import ChatMessageList from "@/components/Chat/ChatMessageList";
import ChatInput from "@/components/Chat/ChatInput";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { fetchChatDetails } from "../../helpers/chatHelpers";
import { useSidebar } from "../../context/SidebarContext";

interface Message {
  id: number;
  question: string;
  answer: string;
  created_at: string;
}

interface ChatData {
  id: number;
  title: string;
  created_at: string;
  messages: Message[];
}

export default function ChatPage() {
  // 🔥 chats context bhi le lo
  const { isOpen, chats } = useSidebar();

  const params = useParams();
  const router = useRouter();

  const [chatData, setChatData] = useState<ChatData | null>(null);
  const [loadingChat, setLoadingChat] = useState(true);
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);

  const {
    input,
    setInput,
    messages,
    setMessages,
    sendMessage,
    isLoading,
    setIsLoading,
  } = useWebSocketChat(chatData?.id ?? undefined);

  // 🔹 Initial chat fetch
  useEffect(() => {
    if (params.id) {
      fetchChatDetails({
        params,
        router,
        setChatData,
        setLoadingChat,
      });
    }
  }, [params.id, router]);

  // 🔹 Listen for chat deletions
  useEffect(() => {
    function handleChatDeleted(e: CustomEvent) {
      const deletedId = e.detail.id;

      // If the deleted chat is currently open
      if (chatData?.id === deletedId) {
        // Find the first remaining chat in sidebar
        const nextChat = chats[0];

        if (nextChat) {
          // Navigate to next chat
          router.push(`/dashboard/history/${nextChat.id}`);
        } else {
          // No chat left, clear current chat
          setChatData(null);
          router.push(`/dashboard/history/new`);
        }
      }
    }

    window.addEventListener("chatDeleted", handleChatDeleted as any);

    return () => {
      window.removeEventListener("chatDeleted", handleChatDeleted as any);
    };
  }, [chatData, chats, router]);

  if (!chatData) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-center flex flex-col items-center">
          <p className="text-xl mb-4">Loading chat...</p>
          <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
        </div>
      </div>
    );
  }

  // 🔥 UI-FIRST title (single source of truth)
  const activeChatTitle =
    chats.find((c) => c.id === chatData.id)?.title ||
    chatData.title ||
    "New Chat";

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
      <div
        className={`flex-1 flex flex-col transition-all duration-300
          ${isOpen ? "lg:ml-72 md:ml-72" : "ml-0"}
        `}
      >
        {/* Header */}
        <div
          className={`border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 
            p-6 pt-[1.67rem] transition-all duration-300
            ${!isOpen ? "pl-40" : ""}
          `}
        >
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">{activeChatTitle}</h1>
          </div>
        </div>

        {/* SCROLLABLE MESSAGE LIST */}
        <div className="flex-1 overflow-y-auto pb-32">
          <ChatMessageList
            messages={[
              ...chatData.messages.flatMap((msg) => [
                {
                  id: msg.id + "-question",
                  text: msg.question,
                  user: true,
                  created_at: msg.created_at,
                },
                {
                  id: msg.id + "-answer",
                  text: msg.answer,
                  user: false,
                  created_at: msg.created_at,
                },
              ]),
              ...messages,
            ]}
            showTimestamp={true}
            isTyping={isLoading}
          />
        </div>

        {/* FIXED INPUT BAR */}
        <ChatInput
          input={input}
          setInput={setInput}
          messages={messages}
          setMessages={setMessages}
          websocket={websocket}
          setWebSocket={setWebSocket}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          chatData={chatData}
        />
      </div>
    </div>
  );
}
