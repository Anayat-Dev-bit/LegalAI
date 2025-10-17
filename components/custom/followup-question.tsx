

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
   useEffect(() => {
    
    const token = localStorage.getItem("token");
        let wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/legal_contract_chat/${token}`;

        // let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`;
    const ws = new WebSocket(wsUrl);
    ws.onopen = () => {
    console.log("WebSocket connected");
    setWebSocket(ws);

    // send initial query if exists
    if (inputQuery) {
      ws.send(JSON.stringify({ input_query: inputQuery }));
    }
  };
    // ws.onopen = () => {
    //   setLoading(true);
    //   const messageToSend = JSON.stringify({ input_query: inputQuery });
    //   ws.send(messageToSend);
    // };
  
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
  }, []);
  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //       let wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/legal_contract_chat/${token}`;

  //       // let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`;
  //   const ws = new WebSocket(wsUrl);
  
  //   ws.onopen = () => {
  //     setLoading(true);
  //     const messageToSend = JSON.stringify({ input_query: inputQuery });
  //     ws.send(messageToSend);
  //   };
  
  //   ws.onmessage = (event) => {
  //     const data = JSON.parse(event.data);
  
  //     if (data.question_id && data.question) {
  //       setLoading(false);
  //       setMessages((prev) => [
  //         ...prev,
  //         { id: data.question_id, type: "question", text: data.question },
  //       ]);
  //     } else if (data.result === "All questions answered." && data.contract_id) {
  //       setContractId(data.contract_id);
  //       setMessages((prev) => [
  //         ...prev,
  //         {
  //           id: Date.now(),
  //           type: "answer",
  //           text: "Your questions are answered. Download the contract below.",
  //         },
  //       ]);
  //       setIsContractReady(true);
  //     } else if (data.result) {
  //       if (!["Authenticated", "All questions saved."].includes(data.result)) {
  //         setLoading(false);
  //       }
  //       if (isFirstResult) {
  //         setIsFirstResult(false);
  //         setMessages((prev) => [
  //           ...prev,
  //           { id: Date.now(), type: "question", text: data.result },
  //         ]);
  //       } else {
  //         setMessages((prev) => [
  //           ...prev,
  //           { id: Date.now(), type: "question", text: data.result },
  //         ]);
  //       }
  //     }
  //   };
  
  //   ws.onerror = (error) => {
  //     console.error("WebSocket error:", error);
  //   };
  
  //   ws.onclose = () => {
  //     console.log("WebSocket closed");
  //   };
  
  //   setWebSocket(ws);
  
  //   return () => {
  //     ws.close();
  //   };
  // }, [inputQuery, isDraftEnabled]);
 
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
        
                // "http://192.168.18.43:8001/legal/create_contract",

        "http://192.168.18.43:8002/legal/create_contract",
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
                                      // "http://192.168.18.43:8001/legal/create_contract",

                      "http://192.168.18.43:8002/legal/create_contract",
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















// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { toast } from "sonner";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import { ArrowUpIcon } from "./icons";
// import { Pencil } from "lucide-react";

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
//     const [editingMessageId, setEditingMessageId] = useState<number | null>(null);
//   const [editText, setEditText] = useState<string>("");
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
//         let wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/legal_contract_chat/${token}`;

//         // let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`;
//     const ws = new WebSocket(wsUrl);
//     ws.onopen = () => {
//     console.log("WebSocket connected");
//     setWebSocket(ws);

//     // send initial query if exists
//     if (inputQuery) {
//       ws.send(JSON.stringify({ input_query: inputQuery }));
//     }
//   };
//     // ws.onopen = () => {
//     //   setLoading(true);
//     //   const messageToSend = JSON.stringify({ input_query: inputQuery });
//     //   ws.send(messageToSend);
//     // };
  
//     ws.onmessage = (event) => {
//       const data = JSON.parse(event.data);
  
//       if (data.question_id && data.question) {
//         setLoading(false);
//         setMessages((prev) => [
//           ...prev,
//           { id: data.question_id, type: "question", text: data.question },
//         ]);
//       } else if (data.result === "All questions answered." && data.contract_id) {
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
//   // useEffect(() => {
//   //   const token = localStorage.getItem("token");
//   //       let wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/legal_contract_chat/${token}`;

//   //       // let wsUrl = `ws://192.168.18.43:8002/ws/legal_contract_chat/${token}`;
//   //   const ws = new WebSocket(wsUrl);
  
//   //   ws.onopen = () => {
//   //     setLoading(true);
//   //     const messageToSend = JSON.stringify({ input_query: inputQuery });
//   //     ws.send(messageToSend);
//   //   };
  
//   //   ws.onmessage = (event) => {
//   //     const data = JSON.parse(event.data);
  
//   //     if (data.question_id && data.question) {
//   //       setLoading(false);
//   //       setMessages((prev) => [
//   //         ...prev,
//   //         { id: data.question_id, type: "question", text: data.question },
//   //       ]);
//   //     } else if (data.result === "All questions answered." && data.contract_id) {
//   //       setContractId(data.contract_id);
//   //       setMessages((prev) => [
//   //         ...prev,
//   //         {
//   //           id: Date.now(),
//   //           type: "answer",
//   //           text: "Your questions are answered. Download the contract below.",
//   //         },
//   //       ]);
//   //       setIsContractReady(true);
//   //     } else if (data.result) {
//   //       if (!["Authenticated", "All questions saved."].includes(data.result)) {
//   //         setLoading(false);
//   //       }
//   //       if (isFirstResult) {
//   //         setIsFirstResult(false);
//   //         setMessages((prev) => [
//   //           ...prev,
//   //           { id: Date.now(), type: "question", text: data.result },
//   //         ]);
//   //       } else {
//   //         setMessages((prev) => [
//   //           ...prev,
//   //           { id: Date.now(), type: "question", text: data.result },
//   //         ]);
//   //       }
//   //     }
//   //   };
  
//   //   ws.onerror = (error) => {
//   //     console.error("WebSocket error:", error);
//   //   };
  
//   //   ws.onclose = () => {
//   //     console.log("WebSocket closed");
//   //   };
  
//   //   setWebSocket(ws);
  
//   //   return () => {
//   //     ws.close();
//   //   };
//   // }, [inputQuery, isDraftEnabled]);
 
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
//    const handleEditMessage = (messageId: number, currentText: string) => {
//     setEditingMessageId(messageId);
//     setEditText(currentText);
//   };

//   // Save edited message
//   const handleSaveEdit = async () => {
//     if (!editingMessageId || !editText.trim()) {
//       toast.error("Please enter valid text");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");
//       // Replace <chatId> with the actual chat ID from your API
//       // You might need to adjust this based on your API structure
//       const response = await axios.put(
//         `${process.env.NEXT_PUBLIC_API_URL}/legal/edit_agent_chat/${editingMessageId}`,
//         { title: editText.trim() },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (response.status === 200) {
//         // Update the message in local state
//         setMessages(prev => prev.map(msg => 
//           msg.id === editingMessageId ? { ...msg, text: editText.trim() } : msg
//         ));
//         toast.success("Message updated successfully");
//         setEditingMessageId(null);
//         setEditText("");
//       } else {
//         toast.error("Failed to update message");
//       }
//     } catch (error) {
//       console.error("Error updating message:", error);
//       toast.error("An error occurred while updating the message");
//     }
//   };

//   // Cancel edit
//   const handleCancelEdit = () => {
//     setEditingMessageId(null);
//     setEditText("");
//   };
//   const handleDownloadContract = async (e: React.MouseEvent) => {
//     e.preventDefault();
//     setisLoading(true);
//     const token = localStorage.getItem("token");
//   console.log("Contract ID being sent:", contractId);

//     try {
//       const response = await axios.post(
        
//                 // "http://192.168.18.43:8001/legal/create_contract",

//         "http://192.168.18.43:8002/legal/create_contract",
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
//                              <Image
//                           src="/images/user-avatar.svg"
//                           width={16}
//                           height={16}
//                           alt="User"
//                           className="text-purple-600 dark:text-purple-300"
//                         />
//                       </div>
//                       <div className="order-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm relative group">
//                         {editingMessageId === msg.id ? (
//                           // Edit mode
//                           <div className="space-y-2">
//                             <Textarea
//                               value={editText}
//                               onChange={(e) => setEditText(e.target.value)}
//                               className="w-full min-h-[80px]"
//                               autoFocus
//                             />
//                             <div className="flex gap-2 justify-end">
//                               <Button
//                                 onClick={handleSaveEdit}
//                                 size="sm"
//                                 className="bg-green-600 hover:bg-green-700 text-white"
//                               >
//                                 Save
//                               </Button>
//                               <Button
//                                 onClick={handleCancelEdit}
//                                 size="sm"
//                                 variant="outline"
//                               >
//                                 Cancel
//                               </Button>
//                             </div>
//                           </div>
//                         ) : (
//                           // Display mode
//                           <>
//                             <p className="text-gray-800 dark:text-white">
//                               {msg.text}
//                             </p>
//                             {msg.text.includes("Download the contract below") && isContractReady && (
//                               <Button
//                                 className="mt-2 text-white"
//                                 onClick={(e) => {
//                                   e.preventDefault();
//                                   setShowModal(true);
//                                 }}
//                               >
//                                 Download Contract
//                               </Button>
//                             )}
//                             {/* Edit button - only show for user messages that aren't the download message */}
//                             {msg.user && !msg.text.includes("Download the contract below") && (
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
//                                 onClick={() => handleEditMessage(msg.id, msg.text)}
//                               >
//                                 <Pencil size={14} />
//                               </Button>
//                             )}
//                           </>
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

//                       "http://192.168.18.43:8002/legal/create_contract",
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