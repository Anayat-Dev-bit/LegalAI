"use client";


import { useState, useEffect ,useRef} from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { ArrowUpIcon, RobotIcon, UserIcon } from  "@/components/custom/icons";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

import { Sidebar } from "@/components/custom/sidebar";
import Loader from "@/components/ui/loader";

export default function Page() {
  const [messages, setMessages] = useState<
  Array<{
    id: number;
    type: "question" | "answer";
    text: string;
    user?: boolean;
  }>
>([]);
const [websocket, setWebSocket] = useState<WebSocket | null>(null);
const [isContractReady, setIsContractReady] = useState(false);
const [showModal, setShowModal] = useState(false);
const [showConfirmationModal, setShowConfirmationModal] = useState(false);
const [userEmail, setUserEmail] = useState<string>("");
const [contractToSend, setContractToSend] = useState(false);
const [input, setInput] = useState<string>("");
const [loading, setLoading] = useState(false);
const [isloading, setisLoading] = useState(true);
const [chatId, setChatId] = useState<number | null>(null);

const [contractId, setContractId] = useState<number | null>(null);
const [isFirstResult, setIsFirstResult] = useState(true);
const messagesEndRef = useRef<HTMLDivElement>(null); 
const searchParams = useSearchParams();
const pathname = usePathname();
const router = useRouter();

  


// const submitFollowUp = () => {
//   if (!input.trim()) {
//     toast.error("Input cannot be empty!");
//     return;
//   }

//   console.log("Sending query to backend:", input);
//   setInput(""); 
//   if (!websocket || websocket.readyState !== WebSocket.OPEN) {
//     const token = localStorage.getItem("token");
//     let wsUrl = `ws://192.168.18.43:8002/ws/search_engine_with_agent_v1/${token}`;

//     const ws = new WebSocket(wsUrl);

//     ws.onopen = () => {
//       setLoading(true);
//       const messageToSend = JSON.stringify({ input_query: input.trim() });
//       console.log("Sending initial query:", messageToSend);
//       ws.send(messageToSend);
//       console.log("WebSocket connected!");
//     };

//     ws.onmessage = (event) => {
//       setLoading(false);
//       const data = JSON.parse(event.data);
//       console.log("Message from server:", data);

//       if (data.result) {
//         setMessages((prev) => [
//           ...prev,
//           { id: Date.now(), type: "question", text: data.result },
//         ]);
//       }
//     };

//     ws.onerror = (error) => {
//       console.error("WebSocket error:", error);
//     };

//     ws.onclose = () => {
//       console.log("WebSocket closed");
//     };

//     setWebSocket(ws);
//   } else {
//     const payload = { input_query: input.trim() };
//     console.log("Sending new query:", payload);
//     websocket.send(JSON.stringify(payload));

//     setMessages((prev) => [
//       ...prev,
//       { id: Date.now(), type: "answer", text: input.trim(), user: true },
//     ]);

//     setInput("");
//   }
// };


const submitFollowUp = () => {
  if (!input.trim()) {
    toast.error("Input cannot be empty!");
    return;
  }

  console.log("Sending query to backend:", input);
  setInput("");

  if (!websocket || websocket.readyState !== WebSocket.OPEN) {
    const token = localStorage.getItem("token");
    let wsUrl = `ws://192.168.18.43:8002/ws/search_engine_with_agent_v1/${token}`;

    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      setLoading(true);
      const messageToSend = JSON.stringify({ input_query: input.trim() });
      console.log("Sending initial query:", messageToSend);
      ws.send(messageToSend);
      console.log("WebSocket connected!");
    };

    ws.onmessage = (event) => {
      setLoading(false);
      const data = JSON.parse(event.data);
      console.log("Message from server:", data);

      if (data.chat_id) {
        setChatId(data.chat_id); // Store chat_id for later use
      }

      if (data.result) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), type: "question", text: data.result },
        ]);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.onclose = () => {
      console.log("WebSocket closed");
    };

    setWebSocket(ws);
  } else {
    const payload = {
      input_query: input.trim(),
      ...(chatId && { chat_id: chatId }), // Only include chat_id if it exists
    };

    console.log("Sending new query:", payload);
    websocket.send(JSON.stringify(payload));

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), type: "answer", text: input.trim(), user: true },
    ]);

    setInput("");
  }
};



useEffect(() => {
  // console.log("Messages updated, scrolling to bottom...");
  if (messagesEndRef.current) {
    console.log("Scrolling to bottom...");
    messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
  } else {
    console.log("messagesEndRef is null!");
  }
}, [messages]);



return (

  <div className="flex min-h-screen bg-gray-100">
  {/* Sidebar */}
  <Sidebar />

  {/* Main Content */}
  <div className="flex-1 flex flex-col justify-center items-center p-4  md:p-8 ml-0 md:ml-64">

  <div
    className="relative w-full max-w-[800px] flex flex-col gap-4 mt-16 px-4  mx-auto"
    >
    {loading && (
      <div className="absolute inset-0 flex justify-center items-center z-[9999]">
        <Loader size="large" />
      </div>
    )}
    <div className="p-14 md:p-0 lg:p-0 xl:p-0 xxl:p-0 flex flex-col gap-2 h-[calc(100vh-120px)] md:h-[600px] lg:h-[600px] xxl:h-[600px] xl:h-[600px] overflow-y-auto pb-[80px] pb-[120px] md:pb-0 lg:pb-0 xl:pb-0 xxl:pb-0">
      {messages
        .filter(
          (msg) =>
            msg.text !== "Authenticated" &&
            msg.text !== "All questions Saved."
        )
        .map((msg, index) => (
          <div
            key={index}
            className={`mb-2 flex ${
              msg.type === "question" ? "items-start" : "items-end"
            }`}
          >
            {msg.type === "question" && (
              <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
                <div className="w-6 h-6 text-gray-500">
                  <RobotIcon size={24} />
                </div>
              </div>
            )}
            {msg.type === "answer" && msg.user && (
              <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
                <div className="w-8 h-8 text-gray-500">
                  <UserIcon />
                </div>
              </div>
            )}
            <div
              className={`p-2 rounded ${
                msg.type === "question"
                  ? "bg-white text-gray-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

      <div ref={messagesEndRef}></div>
    </div>

    <div className="fixed bottom-0 left-0 w-full  p-2 border-t border-gray-300 md:relative md:border-none">
      <div className="relative flex items-end w-full">
        <Textarea
          placeholder="Send a follow-up question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="overflow-y-auto resize-none min-h-[24px] max-h-[50vh]  rounded-lg text-base bg-muted "
            
          style={{
            // minHeight: "24px",
            // maxHeight: "200px",
         borderColor:"#6f00ff"
          }}          rows={3}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              submitFollowUp();
            }
          }}
        />

        <Button
          className="absolute bottom-2 right-2 rounded-full p-1.5 h-fit text-white"
          onClick={submitFollowUp}
          disabled={!input.trim()}
        >
          <ArrowUpIcon size={14} />
        </Button>
      </div>
    </div>
  </div>
</div>
</div>
);
}
