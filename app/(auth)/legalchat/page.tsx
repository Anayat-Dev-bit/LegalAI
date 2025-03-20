// "use client";

// import { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "sonner";
// import { motion } from "framer-motion";
// // import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
// import { useSearchParams, usePathname, useRouter } from "next/navigation";
// import { Suspense } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { FollowUpQuestion } from "@/components/custom/followup-question";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { ArrowUpIcon } from "@/components/custom/icons";
// import { Sidebar } from "@/components/custom/sidebar";

// export default function Page() {
//     const [apiId, setApiId] = useState<string | null>(null);
//     const [inputQuery, setInputQuery] = useState<string>("");
//     const [suggestedActions, setSuggestedActions] = useState<
//       { id: string; title: string; label: string; action: string }[]
//     >([]);
//     const searchParams = useSearchParams();
//     const pathname = usePathname();
//     const router = useRouter();
//     const [isDraftEnabled, setIsDraftEnabled] = useState(true);
  
//     useEffect(() => {
//       const draftParam = searchParams.get("draft");
//       setIsDraftEnabled(draftParam !== "disable"); // Default to enabled if not set
//     }, [searchParams]);
  
//     // Toggle function to update state and URL parameter
//     const handleToggleDraft = () => {
//       const newState = isDraftEnabled ? "disable" : "enable";
//       setIsDraftEnabled(!isDraftEnabled);
  
//       // Update the URL search params without reloading the page
//       const newUrl = `${pathname}?draft=${newState}`;
//       router.push(newUrl, { scroll: false });
//     };
  
//     // Fetch suggested actions from the backend
//     useEffect(() => {
//       const fetchSuggestedActions = async () => {
//         try {
//           const response = await axios.get(
//             `${process.env.NEXT_PUBLIC_API_URL}/legal/get_contract_templates`,
//             {
//               headers: {
//                 "Content-Type": "application/json",
//               },
//             }
//           );
  
//           if (response.data.status === 200) {
//             setSuggestedActions(
//               response.data.result.map((template: { id: string; template_name: string }) => ({
//                 id: template.id,
//                 title: template.template_name,
//                 label: `Use the ${template.template_name} template`,
//                 action: `Use template ID: ${template.id}`,
//               }))
//             );
//           } else {
//             throw new Error(response.data.message || "Failed to fetch templates");
//           }
//         } catch (error) {
//           toast.error("Failed to fetch suggested actions. Please try again!");
//         }
//       };
  
//       fetchSuggestedActions();
//     }, []);
  
//     const handleSuggestedActionClick = (query: string) => {
//       setInputQuery(query);
//       setApiId(Date.now().toString()); // Generate a unique ID for the session
//     };
  
//     const handleTextAreaSubmit = (query: string) => {
//       setInputQuery(query);
//       setApiId(Date.now().toString()); // Generate a unique ID for the session
//     };
  

//   return (
//   //   <div className="flex min-h-screen bg-gray-100">
//   //   {/* Sidebar */}
//   //   <Sidebar />

//   //   {/* Main Content */}
//   //   <div className="flex-1 flex flex-col p-4 md:p-8 ml-0 md:ml-64">
//   //     {apiId ? (
//   //       <FollowUpQuestion inputQuery={inputQuery} />
//   //     ) : (
//   //       <div>
//   //         {/* Suggested Actions Grid */}
//   //         <div
//   //           className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:max-w-[800px] mx-auto mt-4"
//   //           style={{ height: "600px", overflowY: "auto" }}
//   //         >
//   //           {suggestedActions.map((action, index) => (
//   //             <motion.div
//   //               key={index}
//   //               initial={{ opacity: 0, y: 20 }}
//   //               animate={{ opacity: 1, y: 0 }}
//   //               exit={{ opacity: 0, y: 20 }}
//   //               transition={{ delay: 0.05 * index }}
//   //             >
//   //               <button
//   //                 onClick={() => handleSuggestedActionClick(action.title)}
//   //                 className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
//   //               >
//   //                 <span className="font-medium">{action.title}</span>
//   //                 <span className="text-zinc-500 dark:text-zinc-400">
//   //                   {action.label}
//   //                 </span>
//   //               </button>
//   //             </motion.div>
//   //           ))}
//   //         </div>

//   //         {/* Input Area */}
//   //         <div className="mt-4 relative">
//   //           <Textarea
//   //             placeholder="Type your query..."
//   //             value={inputQuery}
//   //             onChange={(e) => {
//   //               setInputQuery(e.target.value);
//   //               e.target.style.height = "auto";
//   //               e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
//   //             }}
//   //             onKeyDown={(e) => {
//   //               if (e.key === "Enter" && !e.shiftKey) {
//   //                 e.preventDefault(); // Prevents new line
//   //                 handleTextAreaSubmit(inputQuery);
//   //               }
//   //             }}
//   //             className="overflow-y-auto resize-none rounded-lg text-base bg-muted border-none"
//   //             style={{
//   //               minHeight: "24px",
//   //               maxHeight: "200px",
//   //               width: "100%",
//   //             }}
//   //           />
//   //           <Button
//   //             onClick={() => handleTextAreaSubmit(inputQuery)}
//   //             className="absolute bottom-1 sm:bottom-2 right-2 rounded-full p-1.5 h-fit text-white"
//   //             style={{ backgroundColor: "#00a689" }}
//   //           >
//   //             <ArrowUpIcon size={14} />
//   //           </Button>
//   //         </div>

//   //         {/* Draft Legal Document Button */}
//   //         <div className="mt-4">
//   //           <button
//   //             type="button"
//   //             onClick={handleToggleDraft}
//   //             className={`py-2 px-4 rounded-md text-white transition-all ${
//   //               isDraftEnabled
//   //                 ? "bg-[#00a689] hover:bg-[#008f76] cursor-pointer"
//   //                 : "bg-gray-400 cursor-pointer opacity-70"
//   //             }`}
//   //           >
//   //             {isDraftEnabled ? "Draft Legal Document" : "Enable Draft"}
//   //           </button>
//   //         </div>
//   //       </div>
//   //     )}
//   //   </div>
//   // </div>
//   <div className="flex min-h-screen bg-gray-100">
//   {/* Sidebar */}
//   <Sidebar />

//   {/* Main Content */}
//   <div className="flex-1 flex flex-col justify-center items-center p-4 md:p-8 ml-0 md:ml-64">
//     {apiId ? (
//       <FollowUpQuestion inputQuery={inputQuery} />
//     ) : (
//       <div className="w-full max-w-[800px] mx-auto">
//         {/* Suggested Actions Grid */}
//         <div
//           className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mt-8"
//           style={{ overflowY: "auto" }}
//         >
//           {suggestedActions.map((action, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 20 }}
//               transition={{ delay: 0.05 * index }}
//               className="w-full"
//             >
//               <button
//                 onClick={() => handleSuggestedActionClick(action.title)}
//                 className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-4 text-base hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
//               >
//                 <span className="font-medium">{action.title}</span>
//                 <span className="text-zinc-500 dark:text-zinc-400">
//                   {action.label}
//                 </span>
//               </button>
//             </motion.div>
//           ))}
//         </div>

//         {/* Input Area */}
//         <div className="mt-12 w-full relative">
//           <Textarea
//             placeholder="Type your query..."
//             value={inputQuery}
//             onChange={(e) => {
//               setInputQuery(e.target.value);
//               e.target.style.height = "auto";
//               e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
//             }}
//             onKeyDown={(e) => {
//               if (e.key === "Enter" && !e.shiftKey) {
//                 e.preventDefault(); // Prevents new line
//                 handleTextAreaSubmit(inputQuery);
//               }
//             }}
//             className="overflow-y-auto resize-none rounded-lg text-base bg-muted  w-full pr-10 "
            
//             style={{
//               minHeight: "24px",
//               maxHeight: "200px",
//            borderColor:"#00a689"
//             }}
//           />
//           <Button
//             onClick={() => handleTextAreaSubmit(inputQuery)}
//             className="absolute top-1/2 right-3 transform -translate-y-1/2 rounded-full p-2 h-fit text-white"
//             style={{ backgroundColor: "#00a689" }}
//           >
//             <ArrowUpIcon size={16} />
//           </Button>
//         </div>
//       </div>
//     )}
//   </div>
// </div>

//   );
// }




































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

const [contractId, setContractId] = useState<number | null>(null);
const [isFirstResult, setIsFirstResult] = useState(true);
const messagesEndRef = useRef<HTMLDivElement>(null); 
const searchParams = useSearchParams();
const pathname = usePathname();
const router = useRouter();

  


const submitFollowUp = () => {
  if (!input.trim()) {
    toast.error("Input cannot be empty!");
    return;
  }

  console.log("Sending query to backend:", input);
  setInput(""); 
  if (!websocket || websocket.readyState !== WebSocket.OPEN) {
    const token = localStorage.getItem("token");
    let wsUrl = `ws://192.168.18.42:8002/ws/search_engine_with_agent/${token}`;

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
    const payload = { input_query: input.trim() };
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
         borderColor:"#00a689"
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
