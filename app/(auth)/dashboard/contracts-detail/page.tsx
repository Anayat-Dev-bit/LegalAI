

// "use client";

// import { useState, useEffect, useRef } from 'react';
// import { useSearchParams } from 'next/navigation';
// import Image from 'next/image';
// import { Button } from '@/components/ui/button';
// import { Textarea } from '@/components/ui/textarea';
// import { Pencil, ArrowUpIcon } from 'lucide-react';
// import axios from "axios";
// import imageUrl from "../../../../public/images/legal-icon .png";
// import { toast } from "sonner";
// import { Modal } from '@/components/ui/modal';
// import Loader from "@/components/ui/loader";
// import { Suspense } from "react";

// interface Question {
//   id: number;
//   question: string;
//   answer: string | null;
// }

// interface ContractHistory {
//   id: number;
  
// input_query: string | null;
//   questions: Question[];
// }

// interface Message {
//   id: string;
//   text: string;
//   type: 'question' | 'answer';
//   user?: boolean;
//   questionId?: number;
// }

// export default function ContractsDetailPage() {
//   const [contractHistory, setContractHistory] = useState<ContractHistory | null>(null);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [input, setInput] = useState('');
//   const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
//   const [editText, setEditText] = useState('');
//   const [isContractReady, setIsContractReady] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [savingEdit, setSavingEdit] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const searchParams = useSearchParams();
//   const contractId = searchParams.get('id');
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [isloading, setisLoading] = useState(false);
//   const [contractToSend, setContractToSend] = useState(false);
//   const [userEmail, setUserEmail] = useState<string>("");

//   // Fetch contract history
//   useEffect(() => {
//   const fetchContractHistory = async () => {
//     if (!contractId) {
//       console.warn("⚠️ No contractId provided!");
//       return;
//     }

//     console.log("🔍 Fetching contract history for contractId:", contractId);

//     try {
//       setLoading(true);

//       const token = localStorage.getItem("token");
//       const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/legal/get_contract_history/${contractId}`;
//       console.log("🌐 GET API URL:", apiUrl);

//       const response = await axios.get(apiUrl, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       console.log("✅ GET Response:", response.data);

//       if (response.data.status === 200) {
//         const data = response.data.result;
//         console.log("📦 Contract history data received:", data);

//         setContractHistory(data);

//         const mappedMessages: Message[] = [];
//         data.questions.forEach((q: Question) => {
//           console.log("➡️ Processing question:", q);

//           if (q.question) {
//             mappedMessages.push({
//               id: `q-${q.id}`,
//               text: q.question,
//               type: "question",
//               questionId: q.id,
//             });
//           }
//           if (q.answer) {
//             mappedMessages.push({
//               id: `a-${q.id}`,
//               text: q.answer,
//               type: "answer",
//               user: true,
//               questionId: q.id,
//             });
//           }
//         });

//         console.log("💬 Mapped messages:", mappedMessages);
//         setMessages(mappedMessages);
//       } else {
//         console.error("❌ Failed to fetch contract history:", response.data.message);
//       }
//     } catch (error) {
//       console.error("💥 Error fetching contract history:", error);
//     } finally {
//       setLoading(false);
//       console.log("🕓 Finished fetchContractHistory");
//     }
//   };

//   fetchContractHistory();
// }, [contractId]);
//   // Scroll to bottom when messages change
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);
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

//   const handleEditMessage = (id: string, text: string) => {
//     setEditingMessageId(id);
//     setEditText(text);
//   };

// const handleSaveEdit = async () => {
//   if (!editingMessageId) {
//     console.warn("⚠️ No editingMessageId found!");
//     return;
//   }

//   try {
//     console.log("🟡 Starting save edit for messageId:", editingMessageId);
//     setSavingEdit(true);

//     const token = localStorage.getItem("token");
//     const messageToEdit = messages.find((msg) => msg.id === editingMessageId);

//     console.log("✏️ messageToEdit found:", messageToEdit);

//     if (!messageToEdit || !messageToEdit.questionId) {
//       console.error("❌ Message or questionId not found", messageToEdit);
//       return;
//     }

//     const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/legal/edit_contract_answer/${messageToEdit.questionId}`;
//     console.log("🌐 PUT API URL:", apiUrl);
//     console.log("📤 Sending answer:", editText);

//     const response = await axios.put(
//       apiUrl,
//       { answer: editText },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     console.log("✅ PUT Response:", response.data);

//     if (response.data.status === 200) {
//       console.log("🎉 Answer updated successfully for questionId:", messageToEdit.questionId);

//       // Update messages state
//       setMessages((prevMessages) =>
//         prevMessages.map((msg) =>
//           msg.id === editingMessageId ? { ...msg, text: editText } : msg
//         )
//       );

//       // Sync contract history
//       if (contractHistory) {
//         const updatedContractHistory = {
//           ...contractHistory,
//           questions: contractHistory.questions.map((q) =>
//             q.id === messageToEdit.questionId ? { ...q, answer: editText } : q
//           ),
//         };
//         console.log("🧩 Updated Contract History:", updatedContractHistory);
//         setContractHistory(updatedContractHistory);
//       }

//       setEditingMessageId(null);
//       setEditText("");
//     } else {
//       console.error("❌ Failed to update answer:", response.data.message);
//       alert("Failed to update answer. Please try again.");
//     }
//   } catch (error) {
//     console.error("💥 Error updating answer:", error);
//     alert("Error updating answer. Please try again.");
//   } finally {
//     setSavingEdit(false);
//     console.log("🕓 Finished handleSaveEdit");
//   }
// };

//   const handleCancelEdit = () => {
//     setEditingMessageId(null);
//     setEditText('');
//   };

//   const submitFollowUp = async () => {
//     if (!input.trim()) return;

//     const newMessage: Message = {
//       id: `user-${Date.now()}`,
//       text: input,
//       type: 'answer',
//       user: true
//     };

//     setMessages(prev => [...prev, newMessage]);
//     setInput('');

//     // Here you would typically send the follow-up to your API
//     // For now, we'll just simulate a response
//     setTimeout(() => {
//       const responseMessage: Message = {
//         id: `bot-${Date.now()}`,
//         text: "Thank you for your response. I've updated the contract details accordingly.",
//         type: 'question'
//       };
//       setMessages(prev => [...prev, responseMessage]);
//     }, 1000);
//   };

//   if (loading) {
//     return (
//       <div className="flex-1 flex flex-col items-center justify-center">
//         <div className="flex space-x-2">
//           <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
//           <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
//           <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
//         </div>
//         <p className="mt-4 text-gray-600 dark:text-gray-400">Loading contract details...</p>
//       </div>
//     );
//   }

//   if (!contractHistory) {
//     return (
//       <div className="flex-1 flex flex-col items-center justify-center">
//         <p className="text-gray-600 dark:text-gray-400">Contract not found</p>
//       </div>
//     );
//   }

//   return (
    
//     <div className="flex-1 flex flex-col">
//       <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center justify-between ml-8">
//             <h1 className="text-xl font-bold">
//               {contractHistory.input_query || `Contract #${contractHistory.id}`}
//             </h1>
//           </div>
//         </div>
//       </div>

//       {/* Chat messages container */}
//       <div className="flex-1 overflow-y-auto p-4">
//         <div className="max-w-3xl mx-auto space-y-6">
//           {/* Messages */}
//           {messages.length === 0 ? (
//             <div className="text-center text-gray-500 dark:text-gray-400 py-8">
//               No questions and answers found for this contract.
//             </div>
//           ) : (
//             messages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`flex items-start gap-4 ${
//                   msg.type === "answer" && msg.user ? "justify-end" : "justify-start"
//                 }`}
//               >
//                 {msg.type === "question" ? (
//                   <>
//                     <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
//                       <Image
//                         src={imageUrl}
//                         width={18}
//                         height={18}
//                         alt="LegalAI"
//                       />
//                     </div>
//                     <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                       <div className="prose prose-p:my-3 prose-p:last:my-0 max-w-none text-gray-800 dark:text-gray-200">
//                         {msg.text.split("\n").map((para, idx) => (
//                           <p key={idx}>{para || <br />}</p>
//                         ))}
//                       </div>
//                     </div>
//                   </>
//                 ) : (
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
//                     <div className="order-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm relative group">
//                       {editingMessageId === msg.id ? (
//                         // Edit mode
//                         <div className="space-y-2">
//                           <Textarea
//                             value={editText}
//                             onChange={(e) => setEditText(e.target.value)}
//                             className="w-full min-h-[80px]"
//                             autoFocus
//                             disabled={savingEdit}
//                           />
//                           <div className="flex gap-2 justify-end">
//                             <Button
//                               onClick={handleSaveEdit}
//                               size="sm"
//                               className="bg-green-600 hover:bg-green-700 text-white"
//                               disabled={savingEdit}
//                             >
//                               {savingEdit ? "Saving..." : "Save"}
//                             </Button>
//                             <Button
//                               onClick={handleCancelEdit}
//                               size="sm"
//                               variant="outline"
//                               disabled={savingEdit}
//                             >
//                               Cancel
//                             </Button>
//                           </div>
//                         </div>
//                       ) : (
//                         // Display mode
//                         <>
//                           <p className="text-gray-800 dark:text-white">
//                             {msg.text}
//                           </p>
//                           {msg.text.includes("Download the contract below") && isContractReady && (
//                             <Button
//                               className="mt-2 text-white"
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 setShowModal(true);
//                               }}
//                             >
//                               Download Contract
//                             </Button>
//                           )}
//                           {/* Edit button - only show for user messages that aren't the download message */}
//                           {msg.user && !msg.text.includes("Download the contract below") && (
//                             <Button
//                               variant="ghost"
//                               size="sm"
//                               className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600"
//                               onClick={() => handleEditMessage(msg.id, msg.text)}
//                             >
//                               <Pencil size={14} />
//                             </Button>
//                           )}
//                         </>
//                       )}
//                     </div>
//                   </>
//                 )}
//               </div>
//             ))
//           )}
//  <Button
//                                 className="mt-2 text-white"
//                                 onClick={(e) => {
//                                   e.preventDefault();
//                                   setShowModal(true);
//                                 }}
//                               >
//                                 Download Contract
//                               </Button>
//           {loading && (
//             <div className="flex items-start gap-4">
//               <div className="bg-white dark:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1 border border-purple-200 dark:border-purple-300">
//                 <Image
//                   src={imageUrl}
//                   width={18}
//                   height={18}
//                   alt="LegalAI"
//                 />
//               </div>
//               <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 max-w-[80%] border border-gray-200 dark:border-gray-700 shadow-sm">
//                 <div className="flex space-x-2">
//                   <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
//                   <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }}></div>
//                   <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }}></div>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div ref={messagesEndRef} />
//         </div>
//       </div>

//       {/* Input area */}
//       <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-5 px-8"> 
//         <div className="max-w-3xl mx-auto relative">
//           <textarea
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(event) => {
//               if (event.key === "Enter" && !event.shiftKey) {
//                 event.preventDefault();
//                 submitFollowUp();
//               }
//             }}
//             placeholder="Answer Follow-up Questions..."
//             className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
//             rows={1}
//             style={{
//               minHeight: "80px",
//               maxHeight: "250px",
//             }}
//             disabled={isContractReady}
//           />
//           <Button
//             onClick={submitFollowUp}
//             disabled={!input.trim() || isContractReady}
//             className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full ${
//               input.trim() && !isContractReady
//                 ? "bg-purple-600 hover:bg-purple-700 text-white"
//                 : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
//             } transition-colors flex items-center justify-center`}
//             style={{
//               width: "32px",
//               height: "32px",
//             }}
//           >
//             <ArrowUpIcon size={16} />
//           </Button>
//         </div>
//       </div>
//        {showModal && (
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








"use client";

import { Attachment, Message } from "ai";
import { useChat } from "ai/react";
import { useState } from "react";

import { Suspense } from "react";
import ContractsDetailPage from "@/components/custom/contractdetail";


export default function Page() {
 

  return (
    <Suspense fallback={<div>Loading...</div>}>

   <ContractsDetailPage/>
    </Suspense>
  );
}
