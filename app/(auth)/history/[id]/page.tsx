



"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronLeft, ArrowUp as ArrowUpIcon } from "lucide-react";
import Image from "next/image";
import { Sidebar } from "@/components/custom/sidebar";
import imageUrl from "../../../../public/images/legal-icon .png";
import DOMPurify from 'dompurify';
import { Fragment } from 'react';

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

interface WebSocketMessage {
  id: number;
  text: string;
  user: boolean;
}

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // State for existing chat data
  const [chatData, setChatData] = useState<ChatData | null>(null);
  const [loadingChat, setLoadingChat] = useState(true);

  // State for WebSocket messages
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<WebSocketMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState<number | null>(null);

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Fetch existing chat data
  useEffect(() => {
    const fetchChatDetails = async () => {
      setLoadingChat(true);
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("[Auth] No token found, redirecting to login");
          toast.error("Please log in to view this chat");
          router.push("/");
          return;
        }
  
        const url = `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chat_by_id/${params.id}`;
        console.log("[API] Fetching chat details from:", url);
  
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        
        console.log("[API] Response status:", response.status);
        const data = await response.json();
        console.log("[API] Response data:", data);
  
        if (response.ok && data.result) {
          console.log("[API] Chat data loaded successfully:", data.result);
          setChatData(data.result);
          // No longer need to store message IDs
          console.log("[API] Chat ID:", data.result.id);
        } else {
          console.error("[API] Error loading chat:", data.message);
          // toast.error(data.message || "Failed to load chat");
        }
      } catch (error) {
        console.error("[API] Exception while fetching chat:", error);
        toast.error("Failed to load chat details");
      } finally {
        setLoadingChat(false);
      }
    };
  
    if (params.id) {
      console.log("[Page] Loading chat with ID:", params.id);
      fetchChatDetails();
    }
  }, [params.id, router]);

  // WebSocket functions
  // const submitFollowUp = () => {
  //   if (!input.trim()) {
  //     toast.error("Message cannot be empty");
  //     return;
  //   }

  //   // Add user message immediately
  //   const userMessage = {
  //     id: Date.now(),
  //     text: input,
  //     user: true,
  //   };
  //   setMessages((prev) => [...prev, userMessage]);
  //   setInput("");
  //   setIsLoading(true);

  //   if (!websocket || websocket.readyState !== WebSocket.OPEN) {
  //     const token = localStorage.getItem("token");
  //     const wsUrl = `ws://192.168.18.43:8002/ws/search_engine_with_agent_v1/${token}`;

  //     const ws = new WebSocket(wsUrl);

  //     ws.onopen = () => {
  //       ws.send(JSON.stringify({ input_query: input.trim() }));
  //     };

  //     ws.onmessage = (event) => {
  //       const data = JSON.parse(event.data);
  //       if (data.chat_id) setChatId(data.chat_id);
  //       if (data.result === "Authenticated") {
  //         return;
  //       }
  //       if (data.result) {
  //         setMessages((prev) => [
  //           ...prev,
  //           { id: Date.now(), text: data.result, user: false },
  //         ]);
  //       }
  //       setIsLoading(false);
  //     };

  //     ws.onerror = (error) => {
  //       console.error("WebSocket error:", error);
  //       setIsLoading(false);
  //     };

  //     ws.onclose = () => {
  //       console.log("WebSocket closed");
  //     };

  //     setWebSocket(ws);
  //   } else {
  //     const payload = {
  //       input_query: input.trim(),
  //       ...(chatId && { id: chatId }),
  //     };
  //     websocket.send(JSON.stringify(payload));
  //   }
  // };
  const submitFollowUp = () => {
    if (!input.trim()) {
      toast.error("Message cannot be empty");
      return;
    }
  
    console.log("[User Input]", input.trim());
    console.log("[Chat ID]", chatData?.id); // Log the chat ID
  
    // Add user message immediately
    const userMessage = {
      id: Date.now(),
      text: input,
      user: true,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
  
    if (!websocket || websocket.readyState !== WebSocket.OPEN) {
      const token = localStorage.getItem("token");
      const wsUrl = `ws://192.168.18.43:8002/ws/search_engine_with_agent_v1/${token}`;
      console.log("[WebSocket] Creating new connection to:", wsUrl);
  
      const ws = new WebSocket(wsUrl);
  
      ws.onopen = () => {
        const payload = {
          input_query: input.trim(),
          ...(chatData?.id && { id: chatData.id }), // Use chat ID instead of message ID
        };
        
        console.log("[WebSocket] Connection opened. Sending payload:", payload);
        ws.send(JSON.stringify(payload));
      };
  
      ws.onmessage = (event) => {
        console.log("[WebSocket] Received message:", event.data);
        const data = JSON.parse(event.data);
        
        if (data.result === "Authenticated") {
          console.log("[WebSocket] Authentication successful");
          return;
        }
        
        if (data.result) {
          console.log("[WebSocket] Received response:", data.result);
          setMessages((prev) => [
            ...prev,
            { id: Date.now(), text: data.result, user: false },
          ]);
        }
        setIsLoading(false);
      };
  
      ws.onerror = (error) => {
        console.error("[WebSocket] Error:", error);
        setIsLoading(false);
      };
  
      ws.onclose = () => {
        console.log("[WebSocket] Connection closed");
      };
  
      setWebSocket(ws);
    } else {
      console.log("[WebSocket] Using existing connection");
      const payload = {
        input_query: input.trim(),
        ...(chatData?.id && { id: chatData.id }), // Use chat ID instead of message ID
      };
      
      console.log("[WebSocket] Sending payload via existing connection:", payload);
      websocket.send(JSON.stringify(payload));
    }
  }; // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, chatData]);
  const renderHTML = (htmlString: string) => {
    const lines = htmlString.split('\n');
    
    return (
      <div>
        {lines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            <span dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(line) }} />
          </Fragment>
        ))}
      </div>
    );
  };
  if (!chatData) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <p className="text-xl mb-4">Loading chat...</p>
          <button
            onClick={() => router.push("/")}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white flex items-center"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-72">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">{chatData.title}</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {formatDateTime(chatData.created_at)}
              </p>
            </div>
          </div>
        </div>

        {/* Chat messages container */}
        <div className="flex-1 overflow-y-auto p-4">
  <div className="max-w-3xl mx-auto space-y-6">
    {/* Existing chat history - now using same layout as new messages */}
    {chatData.messages.map((message) => (
      <div key={message.id} className="space-y-4">
        {/* Question - user message (aligned right) */}
        <div className="flex items-start gap-4 justify-end">
          <div className="order-2 bg-purple-100 dark:bg-purple-900/30 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
            <Image
              src="/images/user-avatar.svg"
              width={16}
              height={16}
              alt="User"
              className="text-purple-600 dark:text-purple-300"
            />
          </div>
          <div className="order-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
            <p className="text-gray-800 dark:text-white">
              {message.question}
            </p>
          </div>
        </div>

        {/* Answer - AI message (aligned left) */}
        <div className="flex items-start gap-4 justify-start">
          <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
            <Image
              src={imageUrl}
              width={18}
              height={18}
              alt="LegalAI"
            />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
            {renderHTML(message.answer)}

            </div>
            <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              {formatDateTime(message.created_at)}
            </div>
          </div>
        </div>
      </div>
    ))}

       
{messages.map((message) => (
  <div
    key={message.id}
    className={`flex items-start gap-4 ${
      message.user ? "justify-end" : "justify-start"
    }`}
  >
    {message.user ? (
      <>
        <div className="order-2 bg-purple-100 dark:bg-purple-900/30 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
          <Image
            src="/images/user-avatar.svg"
            width={16}
            height={16}
            alt="User"
            className="text-purple-600 dark:text-purple-300"
          />
        </div>
        <div className="order-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
          <p className="text-gray-800 dark:text-white">
            {message.text}
          </p>
        </div>
      </>
    ) : (
      <>
        <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
          <Image
 src={imageUrl}             width={18}
            height={18}
            alt="LegalAI"
          />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
          {message.text ? (
            <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
              {message.text.split("\n").map((para, idx) => (
                <p key={idx}>{para || <br />}</p>
              ))}
            </div>
          ) : (
            <div className="flex space-x-2">
              <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          )}
        </div>
      </>
    )}
  </div>
))}

{isLoading && (
  <div className="flex items-start gap-4">
    <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
      <Image
 src={imageUrl}         width={18}
        height={18}
        alt="LegalAI"
      />
    </div>
    <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex space-x-2">
        <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  </div>
)}
          

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input area */}
     
<div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-5 px-8"> {/* Increased vertical padding */}
  <div className="max-w-3xl mx-auto relative">
    <textarea
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          submitFollowUp();
        }
      }}
      placeholder="Ask any legal questions..."
      className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
      rows={1}
      style={{
        minHeight: "80px",  // Increased from 44px
        maxHeight: "250px",  // Increased from 150px
      }}
    />
    <button
      onClick={submitFollowUp}
      disabled={!input.trim() || isLoading}
      className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full ${
        input.trim()
          ? "bg-purple-600 hover:bg-purple-700 text-white"
          : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
      } transition-colors flex items-center justify-center`}
      style={{
        width: "36px",  // Slightly increased
        height: "36px",  // Slightly increased
      }}
    >
      <ArrowUpIcon size={18} />  {/* Slightly larger icon */}
    </button>
  </div>
</div>
      </div>
    </div>
  );
}