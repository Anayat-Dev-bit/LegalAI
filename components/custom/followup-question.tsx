

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { toast } from "sonner";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import { ArrowUpIcon } from "./icons";
// import Loader from "../ui/loader";
// import axios from "axios";
// import { Modal } from "../ui/modal";
// import { useSearchParams, usePathname, useRouter } from "next/navigation";
// import imageUrl from "../../public/images/legal-icon .png";

// import Image from "next/image";

// interface FollowUpQuestionProps {
//   inputQuery: string;
// }

// export function FollowUpQuestion({ inputQuery }: FollowUpQuestionProps) {
//   const [messages, setMessages] = useState<
//     Array<{
//       id: number;
//       type: "question" | "answer";
//       text: string;
//       user?: boolean;
//     }>
//   >([]);
//   const [websocket, setWebSocket] = useState<WebSocket | null>(null);
//   const [isContractReady, setIsContractReady] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [userEmail, setUserEmail] = useState<string>("");
//   const [contractToSend, setContractToSend] = useState(false);
//   const [input, setInput] = useState<string>("");
//   const [loading, setLoading] = useState(true);
//   const [isloading, setisLoading] = useState(false);
//   const [contractId, setContractId] = useState<number | null>(null);
//   const [isFirstResult, setIsFirstResult] = useState(true);
//   const messagesEndRef = useRef<HTMLDivElement>(null); 
//   const searchParams = useSearchParams();
//   const pathname = usePathname();
//   const router = useRouter();
//   const [isDraftEnabled, setIsDraftEnabled] = useState(true);
//   const [legalInputQuery, setLegalInputQuery] = useState<string | null>(null);
// console.log(contractId)
//   useEffect(() => {
//     const savedQuery = localStorage.getItem("legal_input_query");
//     if (savedQuery) {
//       setLegalInputQuery(savedQuery);
//     }
//   }, []);
  
//   useEffect(() => {
//     const draftParam = searchParams.get("draft");
//     setIsDraftEnabled(draftParam !== "disable");
//   }, [searchParams]);

//   const handleDraft = () => {
//     const newState = isDraftEnabled ? "disable" : "enable";
//     setIsDraftEnabled(!isDraftEnabled);
//     const newUrl = `${pathname}?draft=${newState}`;
//     window.history.pushState({}, "", newUrl);
//   };
//    useEffect(() => {
    
//     const token = localStorage.getItem("token");
//         let wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/legal_contract_chat_v2_with_improvements/${token}`;
//   console.log("🔗 Connecting WebSocket to:", wsUrl);

//   // let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`
//     const ws = new WebSocket(wsUrl);
//     ws.onopen = () => {
//     console.log("WebSocket connected");
//     setWebSocket(ws);

//     if (inputQuery) {
//             console.log("📤 Sending initial inputQuery:", inputQuery);

//       ws.send(JSON.stringify({ input_query: inputQuery }));
//     }
//   };
    
  
//     ws.onmessage = (event) => {
//           console.log("📥 Raw WebSocket message:", event.data);

//       const data = JSON.parse(event.data);
//       console.log("📘 Parsed WebSocket data:", data);

//       if (data.question_id && data.question) {
//               console.log("🟦 Received Question:", data.question);

//         setLoading(false);
//         setMessages((prev) => [
//           ...prev,
//           { id: data.question_id, type: "question", text: data.question },
//         ]);
//       } else if (data.result === "All questions answered." && data.contract_id) {
//               console.log("ℹ️ General result received:", data.result);

//         setContractId(data.contract_id);
//         setMessages((prev) => [
//           ...prev,
//           {
//             id: Date.now(),
//             type: "answer",
//             text: "Your questions are answered. Download the contract below.",
//           },
//         ]);
//         setIsContractReady(true);
//       } else if (data.result) {
//         if (!["Authenticated", "All questions saved."].includes(data.result)) {
//           setLoading(false);
//         }
//         if (isFirstResult) {
//           setIsFirstResult(false);
//           setMessages((prev) => [
//             ...prev,
//             { id: Date.now(), type: "question", text: data.result },
//           ]);
//         } else {
//           setMessages((prev) => [
//             ...prev,
//             { id: Date.now(), type: "question", text: data.result },
//           ]);
//         }
//       }
//     };
  
//     ws.onerror = (error) => {
//       console.error("WebSocket error:", error);
//     };
  
//     ws.onclose = () => {
//       console.log("WebSocket closed");
//     };
  
//     setWebSocket(ws);
  
//     return () => {
//       ws.close();
//     };
//   }, []);
 
 
//   const submitFollowUp = () => {
//     if (!websocket || websocket.readyState !== WebSocket.OPEN) {
//       toast.error("WebSocket is not connected!");
//       return;
//     }

//     const lastQuestion = messages[messages.length - 1];
//     if (lastQuestion && lastQuestion.type === "question") {
//       const payload = { question_id: lastQuestion.id, answer: input.trim() };
//       websocket.send(JSON.stringify(payload));

//       setMessages((prev) => [
//         ...prev,
//         { id: Date.now(), type: "answer", text: input.trim(), user: true },
//       ]);

//       setInput("");
//     } else {
//       const payload = { input_query: input.trim() };
//       websocket.send(JSON.stringify(payload));

//       setMessages((prev) => [
//         ...prev,
//         { id: Date.now(), type: "answer", text: input.trim(), user: true },
//       ]);

//       setInput("");
//     }
//   };
  
//   const handleDownloadContract = async (e: React.MouseEvent) => {
//     e.preventDefault();
//     setisLoading(true);
//     const token = localStorage.getItem("token");
//   console.log("Contract ID being sent:", contractId);

//     try {
//       const response = await axios.post(
        
//                 // "http://192.168.18.43:8001/legal/create_contract",

//         "https://backend.legalai.one/legal/create_contract",
//         { contract_id: contractId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//   console.log("Contract response:", response);

//       if (response.status === 200 && response.data.result) {
//         const { pdf_file } = response.data.result;
//         if (pdf_file) {
//           const link = document.createElement("a");
//           link.href = pdf_file;
//           link.download = pdf_file.split("/").pop()!;
//           link.click();
//         }
//                 toast.success(response.data.message);

//         setShowConfirmationModal(true);
//       } else {
//         toast.error(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error downloading contract:", error);
//       toast.error("An error occurred while downloading the contract.");
//     } finally {
//       setShowModal(false);
//       setisLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (messagesEndRef.current) {
//       messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   }, [messages]);

//   return (
//     <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
//       <div className="flex-1 flex flex-col ">
//       <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
//           <div className="flex items-center justify-between ">
//             <div className="flex items-center justify-between ml-8" >
//             <h1 className="text-xl font-bold">{legalInputQuery}</h1>
          
//             </div>
//           </div>
//         </div>

//         {/* Chat messages container */}
//         <div className="flex-1 overflow-y-auto p-4">
//           <div className="max-w-3xl mx-auto space-y-6">
//             {/* Messages */}
//             {messages
//               .filter(
//                 (msg) =>
//                   msg.text !== "Authenticated" &&
//                   msg.text !== "All questions Saved."
//               )
//               .map((msg, index) => (
//                 <div
//                   key={index}
//                   className={`flex items-start gap-4 ${
//                     msg.type === "answer" && msg.user ? "justify-end" : "justify-start"
//                   }`}
//                 >
//                   {msg.type === "question" ? (
//                     <>
//                       <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
//                         <Image
//     src={imageUrl}                          width={18}
//                           height={18}
//                           alt="LegalAI"
//                         />
//                       </div>
//                       <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                         <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
//                           {msg.text.split("\n").map((para, idx) => (
//                             <p key={idx}>{para || <br />}</p>
//                           ))}
//                         </div>
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div className="order-2 bg-purple-100 dark:bg-purple-900/30 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
//                         <Image
//                           src="/images/user-avatar.svg"
//                           width={16}
//                           height={16}
//                           alt="User"
//                           className="text-purple-600 dark:text-purple-300"
//                         />
//                       </div>
//                       <div className="order-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                         <p className="text-gray-800 dark:text-white">
//                           {msg.text}
//                         </p>
//                         {msg.text.includes("Download the contract below") && isContractReady && (
//                           <Button
//                             className="mt-2 text-white"
//                             onClick={(e) => {
//                               e.preventDefault();
//                               setShowModal(true);
//                             }}
//                           >
//                             Download Contract
//                           </Button>
//                         )}
//                       </div>
//                     </>
//                   )}
//                 </div>
//               ))}

//             {loading && (
//               <div className="flex items-start gap-4">
//                 <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
//                   <Image
//     src={imageUrl}                    width={18}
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

//         {/* Input area */}
//         <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-5 px-8"> 
//         <div className="max-w-3xl mx-auto relative">
//         <textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               onKeyDown={(event) => {
//                 if (event.key === "Enter" && !event.shiftKey) {
//                   event.preventDefault();
//                   submitFollowUp();
//                 }
//               }}
//               placeholder="Answer Follow-up Questions..."
//               className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
//               rows={1}
//               style={{
//                 minHeight: "80px",  // Increased from 44px
//                 maxHeight: "250px",  // Increased from 150px
//               }}
//               disabled={isContractReady}
//             />
//             <Button
//               onClick={submitFollowUp}
//               disabled={!input.trim() || isContractReady}
//               className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full ${
//                 input.trim() && !isContractReady
//                   ? "bg-purple-600 hover:bg-purple-700 text-white"
//                   : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
//               } transition-colors flex items-center justify-center`}
//               style={{
//                 width: "32px",
//                 height: "32px",
//               }}
//             >
//               <ArrowUpIcon size={16} />
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Modals */}
//       {showModal && (
//         <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
//           <div className="p-6 w-[300px] md:w-[400px] lg:w-[400px]">
//             <h2 className="text-2xl font-bold mb-6 text-center text-black">Download Contract</h2>
//             <div className="flex justify-center space-x-4">
//               <Button  
//                 onClick={(e) => handleDownloadContract(e)}
//                 className="text-white px-6 py-3 text-lg font-semibold rounded-lg transition"
//               >
//                 {isloading ? <Loader size="small" className="text-white fill-white" /> : "Confirm Download"}
//               </Button>
//               <Button
//                 onClick={() => setShowModal(false)}
//                 className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
//               >
//                 Cancel
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       )}

//       {showConfirmationModal && (
//         <Modal
//           isOpen={showConfirmationModal}
//           onClose={() => setShowConfirmationModal(false)}
//         >
//           <div className="p-6 flex flex-col items-center">
//             <h2 className="text-xl text-black font-bold mb-6 text-center">
//               Do you wish to share this contract with another party?
//             </h2>
//             <div className="flex gap-6 justify-center">
//               <Button
//                 onClick={() => {
//                   setContractToSend(true);
//                   setShowConfirmationModal(false);
//                 }}
//                 className="text-white px-8 py-3 text-lg rounded-lg"
//               >
//                 Yes
//               </Button>
//               <Button
//                 onClick={() => setShowConfirmationModal(false)}
//                 className="bg-gray-300 text-black px-8 py-3 text-lg rounded-lg"
//               >
//                 No
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       )}

//       {contractToSend && (
//         <Modal isOpen={contractToSend} onClose={() => setContractToSend(false)}>
//           <div className="p-6 flex flex-col items-center">
//             <h2 className="text-xl  text-black font-bold mb-6 text-center">
//               Please enter the recipient's email address
//             </h2>
//             <Textarea
//               value={userEmail}
//               onChange={(e) => setUserEmail(e.target.value)}
//               placeholder="Enter email"
//               className="w-full border p-2 rounded-lg mb-4"
//             />
//             <div className="flex gap-6 mt-2 justify-center">
//               <Button
//                 onClick={async (e) => {
//                   e.preventDefault();
//                   setisLoading(true);
//                   if (!userEmail) {
//                     toast.error("Please enter an email address.");
//                     setisLoading(false);
//                     return;
//                   }
//                   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//                   if (!emailRegex.test(userEmail)) {
//                     toast.error("Please enter a valid email address.");
//                     setisLoading(false);
//                     return;
//                   }
//                   const token = localStorage.getItem("token");
//                   try {
//                     const response = await axios.post(
//                                       // "http://192.168.18.43:8001/legal/create_contract",

//                       "hhttps://backend.legalai.one/legal/create_contract",
//                       { contract_id: contractId, email: userEmail },
//                       {
//                         headers: {
//                           Authorization: `Bearer ${token}`,
//                           "Content-Type": "application/json",
//                         },
//                       }
//                     );
//                     console.log(response)
//                     if (response.data.status === 200) {
//                       toast.success("Contract sent successfully!");
//                       setContractToSend(false);
//                     } else {
//                       toast.error("Failed to send contract.");
//                     }
//                   } catch (error) {
//                     console.error("Error sending contract:", error);
//                     toast.error("Failed to send the contract.");
//                   } finally {
//                     setisLoading(false);
//                   }
//                 }}
//                 className="text-white px-6 py-3 text-lg rounded-lg"
//               >
//                 {isloading ? <Loader size="small" className="text-white fill-white" /> : "Submit"}
//               </Button>
//               <Button
//                 onClick={() => setContractToSend(false)}
//                 className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
//               >
//                 Cancel
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       )}
//     </div>
//   );
// }










"use client";

import React, { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { ArrowUpIcon } from "./icons";
import Loader from "../ui/loader";
import axios from "axios";
import { Modal } from "../ui/modal";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import imageUrl from "../../public/images/legal-icon .png";
import Image from "next/image";

interface FollowUpQuestionProps {
  inputQuery: string;
}

interface WebSocketMessage {
  result?: string;
  question_id?: number;
  question?: string;
  contract_id?: number;
  section_start?: boolean;
  section_name?: string;
  progress?: string;
  hint?: string;
  expected_type?: string;
  status?: string;
  message?: string;
}
type MessageType = "question" | "answer" | "section" | "error";

interface ChatMessage {
  id: number;
  type: MessageType;
  text: string;
  user?: boolean;
  sectionName?: string;
  progress?: string;
  hint?: string;
}

export function FollowUpQuestion({ inputQuery }: FollowUpQuestionProps) {
  const [messages, setMessages] = useState<
    Array<{
      id: number;
      type: "question" | "answer" | "section" | "progress" | "hint" | "error";
      text: string;
      user?: boolean;
      sectionName?: string;
      progress?: string;
      hint?: string;
    }>
  >([]);
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);
  const [isContractReady, setIsContractReady] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [contractToSend, setContractToSend] = useState(false);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [isloading, setisLoading] = useState(false);
  const [contractId, setContractId] = useState<number | null>(null);
  const [isFirstResult, setIsFirstResult] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null); 
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isDraftEnabled, setIsDraftEnabled] = useState(true);
  const [legalInputQuery, setLegalInputQuery] = useState<string | null>(null);

  console.log(contractId)

  useEffect(() => {
    const savedQuery = localStorage.getItem("legal_input_query");
    if (savedQuery) {
      setLegalInputQuery(savedQuery);
    }
  }, []);
  
  useEffect(() => {
    const draftParam = searchParams.get("draft");
    setIsDraftEnabled(draftParam !== "disable");
  }, [searchParams]);

  const handleDraft = () => {
    const newState = isDraftEnabled ? "disable" : "enable";
    setIsDraftEnabled(!isDraftEnabled);
    const newUrl = `${pathname}?draft=${newState}`;
    window.history.pushState({}, "", newUrl);
  };

  const processWebSocketMessage = (data: WebSocketMessage) => {
    console.log("📘 Parsed WebSocket data:", data);

    // Skip "Questions grouped by section and saved." message
    if (data.result === "Questions grouped by section and saved.") {
      console.log("ℹ️ Skipping section grouping message");
      return;
    }

    // Handle section start with progress
     if (data.section_start && data.section_name && data.progress) {
      console.log("📋 Section started:", data.section_name);
      const sectionMessage: ChatMessage = {
        id: Date.now(), 
        type: "section", 
        text: data.section_name,
        sectionName: data.section_name,
        progress: data.progress
      };
      setMessages((prev) => [...prev, sectionMessage]);
      return;
    }

    // Handle question with hint and expected type
    if (data.question_id && data.question) {
      console.log("🟦 Received Question:", data.question);
      setLoading(false);
      
      const newMessage = {
        id: data.question_id, 
        type: "question" as const, 
        text: data.question,
        sectionName: data.section_name,
        hint: data.hint
      };

      setMessages((prev) => [...prev, newMessage]);
      return;
    }

    // Handle error messages with hints
    if (data.status === "error" && data.message) {
      console.log("❌ Error message:", data.message);
      setMessages((prev) => [
        ...prev,
        { 
          id: Date.now(), 
          type: "error", 
          text: data.message!
        },
      ]);
      return;
    }

    // Handle contract completion
    if (data.result === "All questions answered." && data.contract_id) {
      console.log("✅ Contract ready with ID:", data.contract_id);
      setContractId(data.contract_id);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          type: "answer",
          text: "Your questions are answered. Download the contract below.",
        },
      ]);
      setIsContractReady(true);
      return;
    }

    // Handle other result messages (skip authentication messages)
    if (data.result && !["Authenticated", "All questions saved."].includes(data.result)) {
      console.log("ℹ️ General result received:", data.result);
      setLoading(false);
      
      if (isFirstResult) {
        setIsFirstResult(false);
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), type: "question", text: data.result! },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), type: "question", text: data.result! },
        ]);
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    let wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/legal_contract_chat_v2_with_improvements/${token}`;
    console.log("🔗 Connecting WebSocket to:", wsUrl);

    const ws = new WebSocket(wsUrl);
    
    ws.onopen = () => {
      console.log("WebSocket connected");
      setWebSocket(ws);

      if (inputQuery) {
        console.log("📤 Sending initial inputQuery:", inputQuery);
        ws.send(JSON.stringify({ input_query: inputQuery }));
      }
    };
    
    ws.onmessage = (event) => {
      console.log("📥 Raw WebSocket message:", event.data);
      
      try {
        const data: WebSocketMessage = JSON.parse(event.data);
        processWebSocketMessage(data);
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };
  
    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };
  
    ws.onclose = () => {
      console.log("WebSocket closed");
    };
  
    setWebSocket(ws);
  
    return () => {
      ws.close();
    };
  }, []);
 
  const submitFollowUp = () => {
    if (!websocket || websocket.readyState !== WebSocket.OPEN) {
      toast.error("WebSocket is not connected!");
      return;
    }

    const lastQuestion = messages[messages.length - 1];
    if (lastQuestion && lastQuestion.type === "question") {
      const payload = { question_id: lastQuestion.id, answer: input.trim() };
      websocket.send(JSON.stringify(payload));

      setMessages((prev) => [
        ...prev,
        { id: Date.now(), type: "answer", text: input.trim(), user: true },
      ]);

      setInput("");
    } else {
      const payload = { input_query: input.trim() };
      websocket.send(JSON.stringify(payload));

      setMessages((prev) => [
        ...prev,
        { id: Date.now(), type: "answer", text: input.trim(), user: true },
      ]);

      setInput("");
    }
  };
  
  const handleDownloadContract = async (e: React.MouseEvent) => {
    e.preventDefault();
    setisLoading(true);
    const token = localStorage.getItem("token");
    console.log("Contract ID being sent:", contractId);

    try {
      const response = await axios.post(
        "https://192.168.18.43:8002/legal/create_contract_optimized_v1",
        { contract_id: contractId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Contract response:", response);

      if (response.status === 200 && response.data.result) {
        const { pdf_file } = response.data.result;
        if (pdf_file) {
          const link = document.createElement("a");
          link.href = pdf_file;
          link.download = pdf_file.split("/").pop()!;
          link.click();
        }
        toast.success(response.data.message);
        setShowConfirmationModal(true);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error downloading contract:", error);
      toast.error("An error occurred while downloading the contract.");
    } finally {
      setShowModal(false);
      setisLoading(false);
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
      <div className="flex-1 flex flex-col ">
        <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
          <div className="flex items-center justify-between ">
            <div className="flex items-center justify-between ml-8" >
              <h1 className="text-xl font-bold">{legalInputQuery}</h1>
            </div>
          </div>
        </div>

        {/* Chat messages container */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Messages */}
            {messages
              .filter(
                (msg) =>
                  msg.text !== "Authenticated" &&
                  msg.text !== "All questions Saved."
              )
              .map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-4 ${
                    (msg.type === "answer" && msg.user) ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.type === "question" ? (
                    <>
                      <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-gray-200 dark:border-gray-300">
                        <Image
                          src={imageUrl}
                          width={18}
                          height={18}
                          alt="LegalAI"
                        />
                      </div>
                      <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
                        {/* Section progress */}
                        {msg.sectionName && (
                          <div className="mb-2 text-sm  font-semibold">
                            {msg.sectionName}
                          </div>
                        )}
                        {/* Question text */}
                        <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
                          {msg.text.split("\n").map((para, idx) => (
                            <p key={idx}>{para || <br />}</p>
                          ))}
                        </div>
                        {/* Hint */}
                        {msg.hint && (
                          <div className="mt-2 p-2 bg-purple-100 dark:bg-purple-900/20 rounded text-sm text-purple-700 dark:text-gray-300 border border-purple-200 dark:border-purple-800">
                            <strong>Hint:</strong> {msg.hint}
                          </div>
                        )}
                      </div>
                    </>
                  ) : msg.type === "section" ? (
                    <>
                      <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-gray-200 dark:border-gray-300">
                        <Image
                          src={imageUrl}
                          width={18}
                          height={18}
                          alt="LegalAI"
                        />
                      </div>
                      <div className="bg-white dark:bg-purple-900/30 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className=" font-semibold">
                          {msg.progress}
                        </div>
                        <div className=" text-sm mt-1">
                          {msg.text}
                        </div>
                      </div>
                    </>
                  ) : msg.type === "error" ? (
                    <>
                      <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-red-200 dark:border-red-300">
                        <Image
                          src={imageUrl}
                          width={18}
                          height={18}
                          alt="LegalAI"
                        />
                      </div>
                      <div className="bg-red-50 dark:bg-red-900/20 rounded-lg px-4 py-3 max-w-[80%] border border-red-200 dark:border-red-700 shadow-sm">
                        <div className="text-red-800 dark:text-red-200 font-semibold">
                          ⚠️ Validation Error
                        </div>
                        <div className="text-red-700 dark:text-red-300 mt-1">
                          {msg.text}
                        </div>
                      </div>
                    </>
                  ) : (
                    // Answer messages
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
                          {msg.text}
                        </p>
                        {msg.text.includes("Download the contract below") && isContractReady && (
                          <Button
                            className="mt-2 text-white"
                            onClick={(e) => {
                              e.preventDefault();
                              setShowModal(true);
                            }}
                          >
                            Download Contract
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}

            {loading && (
              <div className="flex items-start gap-4">
                <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-gray-200 dark:border-gray-300">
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
        <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-5 px-8"> 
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
              placeholder="Answer Follow-up Questions..."
              className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-gray-500 focus:ring-1 focus:ring-purple-500 resize-none"
              rows={1}
              style={{
                minHeight: "80px",
                maxHeight: "250px",
              }}
              disabled={isContractReady}
            />
            <Button
              onClick={submitFollowUp}
              disabled={!input.trim() || isContractReady}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full ${
                input.trim() && !isContractReady
                  ? "bg-purple-600 hover:bg-purple-700 text-white"
                  : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
              } transition-colors flex items-center justify-center`}
              style={{
                width: "32px",
                height: "32px",
              }}
            >
              <ArrowUpIcon size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Modals - unchanged */}
      {showModal && (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
          <div className="p-6 w-[300px] md:w-[400px] lg:w-[400px]">
            <h2 className="text-2xl font-bold mb-6 text-center text-black">Download Contract</h2>
            <div className="flex justify-center space-x-4">
              <Button  
                onClick={(e) => handleDownloadContract(e)}
                className="text-white px-6 py-3 text-lg font-semibold rounded-lg transition"
              >
                {isloading ? <Loader size="small" className="text-white fill-white" /> : "Confirm Download"}
              </Button>
              <Button
                onClick={() => setShowModal(false)}
                className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {showConfirmationModal && (
        <Modal
          isOpen={showConfirmationModal}
          onClose={() => setShowConfirmationModal(false)}
        >
          <div className="p-6 flex flex-col items-center">
            <h2 className="text-xl text-black font-bold mb-6 text-center">
              Do you wish to share this contract with another party?
            </h2>
            <div className="flex gap-6 justify-center">
              <Button
                onClick={() => {
                  setContractToSend(true);
                  setShowConfirmationModal(false);
                }}
                className="text-white px-8 py-3 text-lg rounded-lg"
              >
                Yes
              </Button>
              <Button
                onClick={() => setShowConfirmationModal(false)}
                className="bg-gray-300 text-black px-8 py-3 text-lg rounded-lg"
              >
                No
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {contractToSend && (
        <Modal isOpen={contractToSend} onClose={() => setContractToSend(false)}>
          <div className="p-6 flex flex-col items-center">
            <h2 className="text-xl  text-black font-bold mb-6 text-center">
              Please enter the recipient's email address
            </h2>
            <Textarea
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full border p-2 rounded-lg mb-4"
            />
            <div className="flex gap-6 mt-2 justify-center">
              <Button
                onClick={async (e) => {
                  e.preventDefault();
                  setisLoading(true);
                  if (!userEmail) {
                    toast.error("Please enter an email address.");
                    setisLoading(false);
                    return;
                  }
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(userEmail)) {
                    toast.error("Please enter a valid email address.");
                    setisLoading(false);
                    return;
                  }
                  const token = localStorage.getItem("token");
                  try {
                    const response = await axios.post(
                      "https://192.168.18.43:8002/legal/create_contract_optimized_v1",
                      { contract_id: contractId, email: userEmail },
                      {
                        headers: {
                          Authorization: `Bearer ${token}`,
                          "Content-Type": "application/json",
                        },
                      }
                    );
                    console.log(response)
                    if (response.data.status === 200) {
                      toast.success("Contract sent successfully!");
                      setContractToSend(false);
                    } else {
                      toast.error("Failed to send contract.");
                    }
                  } catch (error) {
                    console.error("Error sending contract:", error);
                    toast.error("Failed to send the contract.");
                  } finally {
                    setisLoading(false);
                  }
                }}
                className="text-white px-6 py-3 text-lg rounded-lg"
              >
                {isloading ? <Loader size="small" className="text-white fill-white" /> : "Submit"}
              </Button>
              <Button
                onClick={() => setContractToSend(false)}
                className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}


