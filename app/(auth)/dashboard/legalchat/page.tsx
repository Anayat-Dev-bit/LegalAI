



"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";

import { toast } from "sonner";
import { Menu, X } from "lucide-react";
import { ChevronLeft, ArrowUp as ArrowUpIcon, Copy, Check } from "lucide-react";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import Image from "next/image";
// import { Sidebar } from "@/components/custom/sidebar";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import imageUrl from "../../../../public/images/legal-icon .png";

import DOMPurify from 'dompurify';
import { Fragment } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Page() {
  const [messages, setMessages] = useState<
    Array<{
      id: number;
      text: string;
      user: boolean; 
      created_at?: string;
    }>
  >([]);
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
    const [copiedMessageId, setCopiedMessageId] = useState<number | null>(null);

    const [sidebarOpen, setSidebarOpen] = useState(false);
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
  const copyToClipboard = async (text: string, messageId: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(messageId);
      toast.success("Copied to clipboard!");
      
      // Reset the icon after 2 seconds
      setTimeout(() => {
        setCopiedMessageId(null);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
      toast.error("Failed to copy to clipboard");
    }
  };
  const submitFollowUp = () => {
    if (!input.trim()) {
      toast.error("Message cannot be empty");
      return;
    }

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
            const wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/search_engine_with_agent_v1/${token}`;

      // const wsUrl = `wss://legalai-api.onrender.com/ws/search_engine_with_agent_v1/${token}`;

      const ws = new WebSocket(wsUrl); {/* Input area */}
   

      ws.onopen = () => {
        ws.send(JSON.stringify({ input_query: input.trim() }));
      };
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.id) setChatId(data.id);
        window.dispatchEvent(new CustomEvent("chatUpdated"));

        if (data.result === "Authenticated") {
          return;
        }
        if (data.result) {
          setMessages((prev) => [
            ...prev,
            { id: Date.now(), text: data.result, user: false },
          ]);

        }
        setIsLoading(false);
      };
console.log()

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
        setIsLoading(false);
      };

      ws.onclose = () => {
        console.log("WebSocket closed");
      };

      setWebSocket(ws);
    } else {
      const payload = {
        input_query: input.trim(),
        ...(chatId && { id: chatId }),
      };
      websocket.send(JSON.stringify(payload));
      window.dispatchEvent(new CustomEvent("chatUpdated"));

    }
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById("sidebar");
      if (sidebarOpen && sidebar && !sidebar.contains(event.target as Node)) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sidebarOpen]);
//   return (
//     <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
//       <Sidebar />

//       <div className="flex-1 flex flex-col ml-72">
//         <div className="flex-1 overflow-y-auto p-4">
//           <div className="max-w-3xl mx-auto space-y-6">
//             {messages.map((message) => (
//               <div
//                 key={message.id}
//                 className={`flex items-start gap-4 ${
//                   message.user ? "justify-end" : "justify-start"
//                 }`}
//               >
//                 {message.user ? (
//                   <>
//                     <div className="order-2 bg-purple-100 dark:bg-purple-900/30 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
//                       <Image
//                         src="/images/user-avatar.svg"
//                         width={16}
//                         height={16}
//                         alt="User"
//                         className="text-purple-600 dark:text-purple-300"
//                       />
//                     </div>
//                     <div className="order-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                       <p className="text-gray-800 dark:text-white">
//                         {message.text}
//                       </p>
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
//                       <Image
//                          src={imageUrl}
//                         width={18}
//                         height={18}
//                         alt="LegalAI"
//                       />
//                     </div>
//                     <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                       <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
                       
//                                 <ReactMarkdown components={{
//         h1: ({node, ...props}) => <h1 className="text-2xl font-bold my-4" {...props} />,
//         h2: ({node, ...props}) => <h2 className="text-xl font-bold my-3" {...props} />,
//         h3: ({node, ...props}) => <h3 className="text-lg font-bold my-2" {...props} />,
//         strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
//         a: ({node, ...props}) => <a className="text-blue-600 hover:underline" {...props} />,
//         ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-1 my-2" {...props} />,
//         ol: ({node, ...props}) => <ol className="list-decimal pl-5 space-y-1 my-2" {...props} />,
//         li: ({node, ...props}) => (
//           <li className="[&>p]:inline [&>p]:m-0" {...props} />
//         ),
//       }}
//     >{message.text}</ReactMarkdown>   

//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             ))}

//             {isLoading && (
//               <div className="flex items-start gap-4">
//                 <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
//                   <Image
//                     src={imageUrl}
//                     width={18}
//                     height={18}
//                     alt="LegalAI"
//                   />
//                 </div>
//                 <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                   <div className="flex space-x-2">
//                     <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
//                     <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
//                     <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             <div ref={messagesEndRef} />
//           </div>
//         </div>

       

// <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-5 px-8"> {/* Increased vertical padding */}
//   <div className="max-w-3xl mx-auto relative">
//     <textarea
//       value={input}
//       onChange={(e) => setInput(e.target.value)}
//       onKeyDown={(event) => {
//         if (event.key === "Enter" && !event.shiftKey) {
//           event.preventDefault();
//           submitFollowUp();
//         }
//       }}
//       placeholder="Ask any legal questions..."
//       className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
//       rows={1}
//       style={{
//         minHeight: "80px",  // Increased from 44px
//         maxHeight: "250px",  // Increased from 150px
//       }}
//     />
//     <button
//       onClick={submitFollowUp}
//       disabled={!input.trim() || isLoading}
//       className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full ${
//         input.trim()
//           ? "bg-purple-600 hover:bg-purple-700 text-white"
//           : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
//       } transition-colors flex items-center justify-center`}
//       style={{
//         width: "36px",  
//         height: "36px", 
//       }}
//     >
//       <ArrowUpIcon size={18} />  
//     </button>
//   </div>
// </div>
//       </div>
//     </div>
//   );
// }
 return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
      {/* <Sidebar /> */}

      <div className="flex-1 flex flex-col lg:ml-0 w-full">
        {/* Chat messages container */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Messages */}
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
                         src={imageUrl}
                        width={18}
                        height={18}
                        alt="LegalAI"
                      />
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
                      <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
                        <ReactMarkdown components={{
                          h1: ({node, ...props}) => <h1 className="text-2xl font-bold my-4" {...props} />,
                          h2: ({node, ...props}) => <h2 className="text-xl font-bold my-3" {...props} />,
                          h3: ({node, ...props}) => <h3 className="text-lg font-bold my-2" {...props} />,
                          strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
                          a: ({node, ...props}) => <a className="text-blue-600 hover:underline" {...props} />,
                          ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-1 my-2" {...props} />,
                          ol: ({node, ...props}) => <ol className="list-decimal pl-5 space-y-1 my-2" {...props} />,
                          li: ({node, ...props}) => (
                            <li className="[&>p]:inline [&>p]:m-0" {...props} />
                          ),
                        }}>{message.text}</ReactMarkdown>
                      </div>
                       <div className="flex items-center justify-end mt-3">
                                            
                                            <button
                                              onClick={() => copyToClipboard(message.text, message.id)}
                                              className="flex items-center gap-1 px-2 py-1 text-xs text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                                              title="Copy to clipboard"
                                            >
                                              {copiedMessageId === message.id ? (
                                                <Check size={14} className="text-green-500" />
                                              ) : (
                                                <Copy size={14} />
                                              )}
                                              {copiedMessageId === message.id ? "Copied!" : "Copy"}
                                            </button>
                                          </div>
                    </div>
                  </>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start gap-4">
                <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
                  <Image
                    src={imageUrl}
                    width={18}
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
        <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-5 px-4 sm:px-8">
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
                minHeight: "80px",
                maxHeight: "250px",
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
                width: "36px",  
                height: "36px", 
              }}
            >
              <ArrowUpIcon size={18} />  
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}