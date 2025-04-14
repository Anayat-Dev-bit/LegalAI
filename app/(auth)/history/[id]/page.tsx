
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronLeft } from "lucide-react";
import axios from "axios";

import { Sidebar } from "@/components/custom/sidebar";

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
  const params = useParams();
  const id = params.id; 
    const router = useRouter();

  const [chatData, setChatData] = useState<ChatData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChatDetails = async () => {
      setLoading(true);

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          toast.error("Authentication token not found. Please log in.");
          router.push("/");
          return;
        }

        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chat_by_id/${id}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
console.log(response)
        if (response.data?.status === 200 && response.data?.result) {
          setChatData(response.data.result);
        } else {
          toast.error(response.data?.message || "Failed to load chat details.");
        }
      } catch (error: any) {
        toast.error("Failed to load chat details. Check your connection.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchChatDetails();
    }
  }, [id, router]);
 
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

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center h-screen bg-gray-900">
  //       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#6f00ff]"></div>
  //     </div>
  //   );
  // }

  if (!chatData) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="text-center">
          <p className="text-xl mb-4">Chat not found</p>
          <button
            onClick={() => router.push("/")}
            className="bg-[#6f00ff] hover:bg-[#5a00cc] px-4 py-2 rounded-lg flex items-center"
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
  
    <div className="flex-1 flex flex-col md:ml-64">
      {/* Header */}
      {/* <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div>
            <h1 className="text-xl font-bold">{chatData.title}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {formatDateTime(chatData.created_at)}
            </p>
          </div>
        </div>
      </div> */}
          <div  className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto ">
            <div>
              <h1 className="text-xl font-bold">{chatData.title}</h1>
              <p className="text-sm text-gray-400">
                {formatDateTime(chatData.created_at)}
              </p>
            </div>
          </div>
        </div>
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {chatData.messages.map((message) => (
            <div key={message.id} className="space-y-4">
              {/* Question */}
              <div className="flex items-start gap-4">
                <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-medium">U</span>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 flex-1 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <p className="text-gray-800 dark:text-white">{message.question}</p>
                </div>
              </div>
  
              {/* Answer */}
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-sm font-medium">AI</span>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 flex-1 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
                    {message.answer.split("\n").map((para, idx) => (
                      <p key={idx}>{para || <br />}</p>
                    ))}
                  </div>
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    {formatDateTime(message.created_at)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
}
