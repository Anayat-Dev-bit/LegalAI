

// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { toast } from "sonner";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import { ArrowUpIcon, RobotIcon, UserIcon } from "./icons";
// import Loader from "../ui/loader";
// import axios from "axios";
// import { Modal } from "../ui/modal";
// import { useSearchParams, usePathname, useRouter } from "next/navigation";
// import { color } from "framer-motion";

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
//     const [isDraftEnabled, setIsDraftEnabled] = useState(true);
//     useEffect(() => {
//       console.log("Loading state changed:", loading);
//     }, [loading]);
//   useEffect(() => {
//     const draftParam = searchParams.get("draft");
//     setIsDraftEnabled(draftParam !== "disable"); // Default to enabled if not set
//   }, [searchParams]);
//   const handleDraft = () => {
//     const newState = isDraftEnabled ? "disable" : "enable";
//     setIsDraftEnabled(!isDraftEnabled);
  
//     // Update the URL without causing a navigation event
//     const newUrl = `${pathname}?draft=${newState}`;
//     window.history.pushState({}, "", newUrl);
//   };
  
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`;
  
   
  
//     const ws = new WebSocket(wsUrl);
  
//     ws.onopen = () => {
//       setLoading(true);
//       const messageToSend = JSON.stringify({ input_query: inputQuery });
//       ws.send(messageToSend);
//       console.log("WebSocket connected!");
//     };
  
//     ws.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       console.log("Message from server:", data);
  
//       if (data.question_id && data.question) {
//         setLoading(false);
//         setMessages((prev) => [
//           ...prev,
//           { id: data.question_id, type: "question", text: data.question },
//         ]);
//       } else if ( data.result === "All questions answered." && data.contract_id) {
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
//   }, [inputQuery, isDraftEnabled]); // Add isDraftEnabled as a dependency
 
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
//     console.log("Downloading contract...");

//     const token = localStorage.getItem("token");
//     console.log("Contract ID being sent:", contractId);

//     try {
//       const response = await axios.post(
//         "http://192.168.18.43:8000/legal/create_contract",
//         { contract_id: contractId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       console.log("Contract creation response:", response.data);

//       if (response.status === 200 && response.data.result) {
//         const { pdf_file, docx_file } = response.data.result;

//         console.log("PDF File:", pdf_file);
//         console.log("DOCX File:", docx_file);

//         if (pdf_file) {
//           const link = document.createElement("a");
//           link.href = pdf_file;
//           link.download = pdf_file.split("/").pop()!;
//           link.click();
//         } else {
//           console.error("PDF file is missing in response!");
//         }

//         toast.success("Contract downloaded successfully!");
//         setShowConfirmationModal(true);
//       } else {
//         toast.error("Failed to generate contract.");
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
//     // console.log("Messages updated, scrolling to bottom...");
//     if (messagesEndRef.current) {
//       console.log("Scrolling to bottom...");
//       messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
//     } else {
//       console.log("messagesEndRef is null!");
//     }
//   }, [messages]);

//   return (
//     <div
//       className="x relative w-full max-w-[800px] mx-auto flex flex-col gap-4"
//     >
//       {loading && (
//         <div className="absolute inset-0 flex justify-center items-center z-[9999]" >
//           <Loader size="large" />
//         </div>
//       )}
//       <div className="p-14 md:p-0 lg:p-0 xl:p-0 xxl:p-0 flex flex-col gap-2 h-[calc(100vh-120px)] md:h-[600px] lg:h-[600px] xxl:h-[600px] xl:h-[600px] overflow-y-auto pb-[80px] pb-[120px] md:pb-0 lg:pb-0 xl:pb-0 xxl:pb-0">
       
//         {messages
//           .filter(
//             (msg) =>
//               msg.text !== "Authenticated" &&
//               msg.text !== "All questions Saved."
//           )
//           .map((msg, index) => (
//             <div
//               key={index}
//               className={`mb-2 flex ${
//                 msg.type === "question" ? "items-start" : "items-end"
//               }`}
//             >
//               {msg.type === "question" && (
//                 <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
//                   {/* <RobotIcon size={24}  className="text-gray-500 w-6 h-6"   /> */}
//                   <div className="w-6 h-6 text-gray-500">
//   <RobotIcon size={24} />
// </div>
//                 </div>
//               )}
//               {msg.type === "answer" && msg.user && (
//                 <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
// <div className="w-8 h-8 text-gray-500">
//   <UserIcon />
// </div>                </div>
//               )}
//               <div
//                 className={`p-2 rounded ${
//                   msg.type === "question"
//                     ? "bg-white text-gray-800"
//                     : "bg-gray-100 text-gray-800"
//                 }`}
//               >
//                 {msg.text}
//               </div>
//               {/* {msg.text.includes("Download the contract below") && isContractReady && (
//             <Button
//             className="mt-2 block" 
//             onClick={(e) => {
//                 e.preventDefault();
//                 setShowModal(true);
//               }}
//             >
//               Download Contract
//             </Button>
//           )} */}
//             </div>
//           ))}

//         <div ref={messagesEndRef}></div>
//         <div>   {isContractReady && (
//         <div 
//         className="mt-2 text-blue-600 hover:underline" 
//         >

//           <Button
//             className=" text-white p-2 rounded-lg"
//             onClick={(e) => {
//               console.log("Download button clicked.");
//               e.preventDefault();
//               setShowModal(true);
//               console.log("Modal state after click:", showModal);
//             }}
//           >
//             Download Contract
//           </Button>
//         </div>
//       )}</div> 
      
//       </div>
   

//       <div className="fixed bottom-0 left-0 w-full  p-2 border-t border-gray-300 md:relative md:border-none">
//         <div className="relative flex items-end w-full">
//           <Textarea
//             placeholder="Send a follow-up question..."
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             className="overflow-y-auto resize-none min-h-[24px] max-h-[50vh]  rounded-lg text-base bg-muted "
//             disabled={isContractReady}
//             style={{
//               // minHeight: "24px",
//               // maxHeight: "200px",
//            borderColor:"#6f00ff"
//             }}
//             // className="w-full min-h-[24px] max-h-[50vh] overflow-auto resize-none rounded-lg text-base bg-muted border-none p-2 focus:outline-none"
//             rows={3}
//             onKeyDown={(event) => {
//               if (event.key === "Enter" && !event.shiftKey) {
//                 event.preventDefault();
//                 submitFollowUp();
//               }
//             }}
//           //   style={{
             
//           //  borderColor:"#00a689"
//           //   }}
//           />

//           <Button
//             className="absolute bottom-2 right-2 rounded-full p-1.5 h-fit text-white  "
//             onClick={submitFollowUp}
//             disabled={!input.trim()}
//           >
//             <ArrowUpIcon size={14} />
//           </Button>
//         </div>
//       </div>
//       <div>
 


//   </div>  
     
//       {showModal && (
//   <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
//     <div className="p-6 w-[300px] md:w-[400px] lg:w-[400px] ">
//       <h2 className="text-2xl font-bold mb-6 text-center">Download Contract</h2>
//       <div className="flex justify-center space-x-4">
//         <Button
//           onClick={(e) => handleDownloadContract(e)}
//           className=" text-white px-6 py-3 text-lg font-semibold rounded-lg transition"
//         >
//           {isloading ?  <Loader size="small"className="text-white fill-white "  /> : "Confirm Download"}
//         </Button>
//         <Button
//           onClick={() => setShowModal(false)}
//           className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
//         >
//           Cancel
//         </Button>
//       </div>
//     </div>
//   </Modal>
// )}

//       {showConfirmationModal && (
//         <Modal
//           isOpen={showConfirmationModal}
//           onClose={() => setShowConfirmationModal(false)}
//         >
//           <div className="p-6 flex flex-col items-center">
//             <h2 className="text-xl font-bold mb-6 text-center">
//               Do you wish to share this contract with another party?
//             </h2>
//             <div className="flex gap-6 justify-center">
//               <Button
//                 onClick={() => {
//                   setContractToSend(true);
//                   setShowConfirmationModal(false); // Close the confirmation modal
//                 }}
//                 className=" text-white px-8 py-3 text-lg rounded-lg"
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
//             <h2 className="text-xl font-bold mb-6 text-center">
//               Please enter the recipient's email address
//             </h2>
//             <Textarea
//               value={userEmail}
//               onChange={(e) => setUserEmail(e.target.value)}
//               placeholder="Enter email"
//               className="w-3/4 border p-2 rounded-lg" // Adjusted width and padding
//             />
//             <div className="flex gap-6 mt-6 justify-center">
//               <Button
//                 onClick={async (e) => {
//                   e.preventDefault(); // Prevent page reload
//                   setisLoading(true);
//                   if (!userEmail) {
//                     toast.error("Please enter an email address.");
//                     setisLoading(false); // Ensure loading is stopped if validation fails
//                     return;
//                   }
//                   // Email validation regex
//                   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//                   if (!emailRegex.test(userEmail)) {
//                     toast.error("Please enter a valid email address.");
//                     setisLoading(false); // Stop loading if validation fails
//                     return;
//                   }
//                   const token = localStorage.getItem("token");
// console.log(userEmail)
//                   try {
//                     const response = await axios.post(
//                       "http://192.168.18.43:8000/legal/create_contract",
//                       { contract_id: contractId, email: userEmail },
//                       {
//                         headers: {
//                           Authorization: `Bearer ${token}`,
//                           "Content-Type": "application/json",
//                         },
//                       }
//                     );
//                     console.log("Contract creation response:", response.data);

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
//                 className=" text-white px-6 py-3 text-lg rounded-lg"
//                 style={{ backgroundColor: "#6f00ff" }}
//               >
//                           {isloading ?  <Loader size="small"className="text-white fill-white "  /> : " Submit"}

               
//               </Button>
//               <Button
//                 onClick={() => setContractToSend(false)}
//                 className="bg-gray-300 text-black px-6 py-3 text-lg font-semibold rounded-lg hover:bg-gray-400 transition"
//                 >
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

export function FollowUpQuestion({ inputQuery }: FollowUpQuestionProps) {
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
  const [loading, setLoading] = useState(true);
  const [isloading, setisLoading] = useState(false);
  const [contractId, setContractId] = useState<number | null>(null);
  const [isFirstResult, setIsFirstResult] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null); 
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isDraftEnabled, setIsDraftEnabled] = useState(true);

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
  
  useEffect(() => {
    const token = localStorage.getItem("token");
    let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`;
  
    const ws = new WebSocket(wsUrl);
  
    ws.onopen = () => {
      setLoading(true);
      const messageToSend = JSON.stringify({ input_query: inputQuery });
      ws.send(messageToSend);
    };
  
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
  
      if (data.question_id && data.question) {
        setLoading(false);
        setMessages((prev) => [
          ...prev,
          { id: data.question_id, type: "question", text: data.question },
        ]);
      } else if (data.result === "All questions answered." && data.contract_id) {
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
      } else if (data.result) {
        if (!["Authenticated", "All questions saved."].includes(data.result)) {
          setLoading(false);
        }
        if (isFirstResult) {
          setIsFirstResult(false);
          setMessages((prev) => [
            ...prev,
            { id: Date.now(), type: "question", text: data.result },
          ]);
        } else {
          setMessages((prev) => [
            ...prev,
            { id: Date.now(), type: "question", text: data.result },
          ]);
        }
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
  }, [inputQuery, isDraftEnabled]);
 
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

    try {
      const response = await axios.post(
        "http://192.168.18.43:8000/legal/create_contract",
        { contract_id: contractId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200 && response.data.result) {
        const { pdf_file } = response.data.result;
        if (pdf_file) {
          const link = document.createElement("a");
          link.href = pdf_file;
          link.download = pdf_file.split("/").pop()!;
          link.click();
        }
        toast.success("Contract downloaded successfully!");
        setShowConfirmationModal(true);
      } else {
        toast.error("Failed to generate contract.");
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
      <div className="flex-1 flex flex-col">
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
                    msg.type === "answer" && msg.user ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.type === "question" ? (
                    <>
                      <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
                        <Image
    src={imageUrl}                          width={18}
                          height={18}
                          alt="LegalAI"
                        />
                      </div>
                      <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
                        <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
                          {msg.text.split("\n").map((para, idx) => (
                            <p key={idx}>{para || <br />}</p>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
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
                <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
                  <Image
    src={imageUrl}                    width={18}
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
              className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              rows={1}
              style={{
                minHeight: "80px",  // Increased from 44px
                maxHeight: "250px",  // Increased from 150px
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

      {/* Modals */}
      {showModal && (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
          <div className="p-6 w-[300px] md:w-[400px] lg:w-[400px]">
            <h2 className="text-2xl font-bold mb-6 text-center">Download Contract</h2>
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
            <h2 className="text-xl font-bold mb-6 text-center">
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
            <h2 className="text-xl font-bold mb-6 text-center">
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
                      "http://192.168.18.43:8000/legal/create_contract",
                      { contract_id: contractId, email: userEmail },
                      {
                        headers: {
                          Authorization: `Bearer ${token}`,
                          "Content-Type": "application/json",
                        },
                      }
                    );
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