"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import useWebSocketChat from "@/components/Chat/useWebSocketChat";
import ChatMessageList from "@/components/Chat/ChatMessageList";
import ChatInput from "@/components/Chat/ChatInput";
import { useSidebar } from "../context/SidebarContext";
import { fetchChatDetails } from "../helpers/chatHelpers";

export default function Page() {
  const { isOpen, chats } = useSidebar();
  const params = useParams();
  const router = useRouter();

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

  const [chatData, setChatData] = useState<ChatData | null>(null);
  const [loadingChat, setLoadingChat] = useState(true);

  const {
    input,
    setInput,
    messages,
    setMessages,
    websocket,
    setWebSocket,
    sendMessage,
    isLoading,
    setIsLoading,
  } = useWebSocketChat(chatData?.id ?? undefined);

  useEffect(() => {
    if (params.id) {
      console.log("[Page] Loading chat with ID:", params.id);

      fetchChatDetails({
        params,
        router,
        setChatData,
        setLoadingChat,
      });
    }
  }, [params.id, router]);

  useEffect(() => {
    function handleChatDeleted(e: CustomEvent) {
      const deletedId = e.detail.id;

      if (chatData?.id === deletedId) {
        const nextChat = chats[0];

        if (nextChat) {
          router.push(`/dashboard/history/${nextChat.id}`);
        } else {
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

  const activeChatTitle =
    chats.find((c) => c.id === chatData?.id)?.title ||
    chatData?.title ||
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
            <div>
              <h1 className="text-xl font-bold">{activeChatTitle}</h1>
            </div>
          </div>
        </div>

        {/* MESSAGE AREA - SCROLLABLE */}
        <div className="flex-1 overflow-y-auto pb-32">
          <ChatMessageList
            messages={messages.map((m) => ({
              ...m,
              created_at: m.created_at ?? new Date().toISOString(),
            }))}
            showTimestamp
            isTyping={isLoading}
          />
        </div>

        {/* FIXED INPUT */}
        <ChatInput
          input={input}
          setInput={setInput}
          messages={messages}
          setMessages={setMessages}
          websocket={websocket}
          setWebSocket={setWebSocket}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
        />
      </div>
    </div>
  );
}
