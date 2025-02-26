// import React, { useRef, useEffect, useState, useCallback } from "react";
// import { toast } from "sonner";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import { ArrowUpIcon, RobotIcon, UserIcon } from "./icons";  // Assuming UserIcon is available
// import { Modal } from "../ui/modal";
// import axios from "axios";
// import Loader from "../ui/loader";

// interface FollowUpQuestionProps {
//   apiId: number;
// }

// export function FollowUpQuestion({ apiId }: FollowUpQuestionProps) {
//   const textareaRef = useRef<HTMLTextAreaElement>(null);
//   const [input, setInput] = useState<string>("");
//   const [messages, setMessages] = useState<
//     Array<{ id: number; type: "question" | "answer"; text: string; user?: boolean }>
//   >([]);
//   const [websocket, setWebSocket] = useState<WebSocket | null>(null);
//   const [isContractReady, setIsContractReady] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [showConfirmationModal, setShowConfirmationModal] = useState(false);
//   const [userEmail, setUserEmail] = useState<string>("");
//   const [contractToSend, setContractToSend] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement>(null); 
//   useEffect(() => {
//     if (textareaRef.current) {
//       adjustHeight();
//     }

//     // Initialize WebSocket
//     const token = localStorage.getItem("token");
//     const wsUrl = `ws://192.168.18.42:8002/ws/legal_contract_chat/${token}`;
//     const ws = new WebSocket(wsUrl);
//     ws.onopen = () => {
//       console.log("WebSocket connected!");
//       ws.send(JSON.stringify({ id: apiId }));
//     };

//     ws.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       console.log("Message from server:", data);

//       if (data.result === "All questions answered.") {
//         setMessages((prev) => [
//           ...prev,
//           { id: Date.now(), type: "answer", text: "Your questions are answered. Download the contract below." },
//         ]);
//         setIsContractReady(true);
//       } else if (data.question_id && data.question) {
//         setMessages((prev) => [
//           ...prev,
//           { id: data.question_id, type: "question", text: data.question },
//         ]);
//       } else if (data.question_id && data.answer) {
//         setMessages((prev) => [
//           ...prev,
//           { id: data.question_id, type: "answer", text: data.answer },
//         ]);
//       } else {
//         console.error("Unexpected data format:", data);
//       }
//     };

//     ws.onerror = (error) => {
//       console.error("WebSocket error:", error);
//     };

//     ws.onclose = () => {
//       console.log("WebSocket disconnected!");
//     };

//     setWebSocket(ws);

//     return () => {
//       ws.close();
//     };
//   }, [apiId]);
//   //   ws.onopen = () => {
//   //     console.log("WebSocket connected!");
//   //     // Send the API ID
//   //     ws.send(JSON.stringify({ id: apiId }));
//   //   };

//   //   ws.onmessage = (event) => {
//   //     const data = JSON.parse(event.data);
//   //     console.log("Message from server:", data);  // Log to see the full message from the server

//   //     if (data.question_id && data.question) {
//   //       // Add the question to the messages list
//   //       setMessages((prev) => [
//   //         ...prev,
//   //         { id: data.question_id, type: "question", text: data.question },
//   //       ]);
//   //     } else if (data.question_id && data.answer) {
//   //       // Check if answer exists and add it to messages list
//   //       setMessages((prev) => [
//   //         ...prev,
//   //         { id: data.question_id, type: "answer", text: data.answer },
//   //       ]);
//   //     } else {
//   //       console.error("Unexpected data format:", data);
//   //     }
//   //   };

//   //   ws.onerror = (error) => {
//   //     console.error("WebSocket error:", error);
//   //     // toast.error("WebSocket connection failed!");
//   //   };

//   //   ws.onclose = () => {
//   //     console.log("WebSocket disconnected!");
//   //   };

//   //   setWebSocket(ws);

//   //   // Cleanup WebSocket on unmount
//   //   return () => {
//   //     ws.close();
//   //   };
//   // }, [apiId]);

//   const adjustHeight = () => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto";
//       textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
//     }
//   };

//   const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
//     setInput(event.target.value);
//     adjustHeight();
//   };
//   const [loading, setLoading] = useState(false);

//   const submitFollowUp = useCallback(() => {
//     if (!websocket || websocket.readyState !== WebSocket.OPEN) {
//       toast.error("WebSocket is not connected!");
//       return;
//     }

//     const payload = { question_id: messages[messages.length - 1]?.id, answer: input.trim() };
//     console.log("Sending payload:", payload);

//     websocket.send(JSON.stringify(payload));

//     // Start a timeout for server response
//     const timeout = setTimeout(() => {
//       toast.error("No response from server!");
//     }, 5000);

//     const handleResponse = (event: MessageEvent) => {
//       clearTimeout(timeout);
//       const data = JSON.parse(event.data);
//       console.log("Message from server:", data);  // Log to check if the server response contains an answer

//       if (data.answer) {
//         setMessages((prev) => [
//           ...prev,
//           { id: payload.question_id, type: "answer", text: data.answer },
//         ]);
//       } else {
//         // toast.error("Invalid response from server!");
//       }
//     };

//     console.log("Latest question ID:", messages[messages.length - 1]?.id);
//     if (websocket.readyState !== WebSocket.OPEN) {
//       console.error("WebSocket not open. State:", websocket.readyState);
//       toast.error("WebSocket is not connected!");
//       return;
//     }

//     console.log("Sending payload:", payload);
//     console.log("WebSocket readyState:", websocket.readyState);

//     websocket.addEventListener("message", handleResponse, { once: true });

//     setMessages((prev) => [
//       ...prev,
//       { id: Date.now(), type: "answer", text: input.trim(), user: true },  // Adding user icon
//     ]);

//     setInput(""); // Clear input after sending
//   }, [websocket, input, messages]);
//   const handleDownloadContract = async (e: React.MouseEvent) => {
//     e.preventDefault();  // Prevents page reload
//     setLoading(true); 
//     console.log("Downloading contract...");
//     const token = localStorage.getItem("token");
//     try {
//       const response = await axios.post(
//         "http://192.168.100.12:8001/legal/create_contract", 
//         { contract_id: apiId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       console.log("Contract creation response:", response.data);
  
//       if (response.data.status === 200) {
//         const { pdf_file, docx_file } = response.data.result;
//         const link = document.createElement("a");
  
//         // Download PDF
//         link.href = pdf_file;
//         link.download = pdf_file.split("/").pop()!;
//         link.click();
  
//         // Download DOCX
//         link.href = docx_file;
//         link.download = docx_file.split("/").pop()!;
//         link.click();
  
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
//       setLoading(false);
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
//     <div className="relative w-full flex flex-col gap-4">
//         {loading && (
//       <div className="absolute inset-0 flex justify-center items-center  z-[9999] ">
//         <Loader size="large" /> 
//       </div>
//     )}
//     <div
//   className="flex flex-col gap-2  h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 scrollbar-thumb-rounded"
// >
//   {messages.map((msg, index) => (
//     <div
//       key={index}
//       className={`mb-2 flex ${msg.type === "question" ? "items-start" : "items-end"}`}
//     >
//       {msg.type === "question" && (
//         <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
//           <RobotIcon className="w-6 h-6 text-gray-500" size={24} />
//         </div>
//       )}
//       {msg.type === "answer" && msg.user && (
//         <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
//           <UserIcon className="w-6 h-8 text-gray-500" size={24} />
//         </div>
//       )}
//       <div
//         className={`p-2 rounded ${
//           msg.type === "question" ? "bg-white text-gray-800" : "bg-gray-100 text-gray-800"
//         }`}
//       >
//         {msg.text}
//       </div>
//     </div>
//   ))}
//   <div ref={messagesEndRef}></div>
// </div>
// {isContractReady && (
//           <div className="flex justify-center mt-4">
//               <Button
//             className="bg-blue-500 text-white p-2 rounded-lg"
//             onClick={(e) => {
//               console.log("Download button clicked.");
//               e.preventDefault();
//               setShowModal(true);
//               console.log("Modal state after click:", showModal);
//             }}
//           >
//   Download Contract
// </Button>

//           </div>
//         )}


//       <Textarea
//         ref={textareaRef}
//         placeholder="Send a follow-up question..."
//         value={input}
//         onChange={handleInput}
//         className="min-h-[24px] overflow-hidden resize-none rounded-lg text-base bg-muted border-none"
//         rows={3}
//         onKeyDown={(event) => {
//           if (event.key === "Enter" && !event.shiftKey) {
//             event.preventDefault();
//             submitFollowUp();
//           }
//         }}
//       />

//       <Button
//         className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//         onClick={(e) => {
//           e.preventDefault();
//           submitFollowUp();
//         }}
//         disabled={!input.trim()}
//       >
//         <ArrowUpIcon size={14} />
//       </Button>  
//       {showModal && (
//         <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
//         <div className="p-4">
//           <h2 className="text-xl font-bold mb-4">Download Contract</h2>
//           <Button onClick={(e) => handleDownloadContract(e)} className="bg-blue-500 text-white p-2 rounded-lg">
//   Confirm Download
// </Button>

//           <Button onClick={() => setShowModal(false)} className="bg-gray-300 text-black p-2 rounded-lg ml-2">
//             Cancel
//           </Button>
//         </div>
//       </Modal>
      
//       )}
//       {showConfirmationModal && (
//   <Modal isOpen={showConfirmationModal} onClose={() => setShowConfirmationModal(false)}>
//   <div className="p-6 flex flex-col items-center">
//     <h2 className="text-xl font-bold mb-6 text-center">
//       Do you wish to share this contract with another party?
//     </h2>
//     <div className="flex gap-6 justify-center">
//       <Button
//         onClick={() => {
//           setContractToSend(true);
//           setShowConfirmationModal(false); // Close the confirmation modal
//         }}
//         className="bg-blue-500 text-white px-8 py-3 text-lg rounded-lg"
//       >
//         Yes
//       </Button>
//       <Button
//         onClick={() => setShowConfirmationModal(false)}
//         className="bg-gray-300 text-black px-8 py-3 text-lg rounded-lg"
//       >
//         No
//       </Button>
//     </div>
//   </div>
// </Modal>

// )}

// {contractToSend && (
//  <Modal isOpen={contractToSend} onClose={() => setContractToSend(false)}>
//  <div className="p-6 flex flex-col items-center">
//    <h2 className="text-xl font-bold mb-6 text-center">
//      Please enter the recipient's email address
//    </h2>
//    <Textarea
//      value={userEmail}
//      onChange={(e) => setUserEmail(e.target.value)}
//      placeholder="Enter email"
//      className="w-3/4 border p-2 rounded-lg" // Adjusted width and padding
//    />
//    <div className="flex gap-6 mt-6 justify-center">
//      <Button
//        onClick={async (e) => {
//          e.preventDefault(); // Prevent page reload
//          setLoading(true); 
//          if (!userEmail) {
//            toast.error("Please enter an email address.");
//            setLoading(false); // Ensure loading is stopped if validation fails
//            return;
//          }
//          // Email validation regex
//          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//          if (!emailRegex.test(userEmail)) {
//            toast.error("Please enter a valid email address.");
//            setLoading(false); // Stop loading if validation fails
//            return;
//          }
//          const token = localStorage.getItem("token");

//          try {
//            const response = await axios.post(
//              "http://192.168.100.12:8001/legal/create_contract",
//              { contract_id: apiId, email: userEmail },
//              {
//                headers: {
//                  Authorization: `Bearer ${token}`,
//                  "Content-Type": "application/json",
//                },
//              }
//            );
//            console.log("Contract creation response:", response.data);

//            if (response.data.status === 200) {
//              toast.success("Contract sent successfully!");
//              setContractToSend(false);
//            } else {
//              toast.error("Failed to send contract.");
//            }
//          } catch (error) {
//            console.error("Error sending contract:", error);
//            toast.error("Failed to send the contract.");
//          } finally {
//            setLoading(false);
//          }
//        }}
//        className="bg-blue-500 text-white px-6 py-3 text-lg rounded-lg"
//      >
//        Submit
//      </Button>
//      <Button
//        onClick={() => setContractToSend(false)}
//        className="bg-gray-300 text-black px-6 py-3 text-lg rounded-lg"
//      >
//        Cancel
//      </Button>
//    </div>
//  </div>
// </Modal>

// )}

//     </div>
    
  
//   );
// }




"use client";

import React, { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { ArrowUpIcon, RobotIcon, UserIcon } from "./icons";
import Loader from "../ui/loader";
import axios from "axios";
import { Modal } from "../ui/modal";
interface FollowUpQuestionProps {
  inputQuery: string;
}

export function FollowUpQuestion({  inputQuery }: FollowUpQuestionProps) {
  const [messages, setMessages] = useState<
    Array<{ id: number; type: "question" | "answer"; text: string; user?: boolean }>
  >([]);
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);
  const [isContractReady, setIsContractReady] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [contractToSend, setContractToSend] = useState(false);
    const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [contractId, setContractId] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const wsUrl = `ws://192.168.18.42:8002/ws/legal_contract_chat/${token}`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      const messageToSend = JSON.stringify({ input_query: inputQuery });
    console.log("Message sent to WebSocket:", messageToSend);
      console.log("WebSocket connected!");
      ws.send(JSON.stringify({ input_query: inputQuery }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Message from server:", data);

      if (data.question_id && data.question) {
        setMessages((prev) => [
          ...prev,
          { id: data.question_id, type: "question", text: data.question },
        ]);
      } else if (data.result === "All questions answered." && data.contract_id) {
        setContractId(data.contract_id); 
        setMessages((prev) => [
          ...prev,
          { id: Date.now(), type: "answer", text: "Your questions are answered. Download the contract below." },
        ]);
        setIsContractReady(true);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      toast.error("WebSocket connection failed!");
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected!");
    };

    setWebSocket(ws);

    return () => {
      ws.close();
    };
  }, [inputQuery]);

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
    }
  };
  const handleDownloadContract = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log("Downloading contract...");
    
    const token = localStorage.getItem("token");
    console.log("Contract ID being sent:", contractId);
  
    try {
      const response = await axios.post(
        "http://192.168.18.42:8000/legal/create_contract",
        { contract_id: contractId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      console.log("Contract creation response:", response.data);
  
      if (response.status === 200 && response.data.result) {
        const { pdf_file, docx_file } = response.data.result;
  
        console.log("PDF File:", pdf_file);
        console.log("DOCX File:", docx_file);
  
        if (pdf_file) {
          const link = document.createElement("a");
          link.href = pdf_file;
          link.download = pdf_file.split("/").pop()!;
          link.click();
        } else {
          console.error("PDF file is missing in response!");
        }
  
        // if (docx_file) {
        //   const link = document.createElement("a");
        //   link.href = docx_file;
        //   link.download = docx_file.split("/").pop()!;
        //   link.click();
        // } 
        // else {
        //   console.error("DOCX file is missing in response!");
        // }
  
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
      setLoading(false);
    }
  };
  
  // const handleDownloadContract = async (e: React.MouseEvent) => {
  //   e.preventDefault();  
  //   setLoading(true); 
  //   console.log("Downloading contract...");
  //   const token = localStorage.getItem("token");
  //   console.log("Contract ID being sent:", contractId);
  //   try {
  //     const response = await axios.post(
  //       "http://192.168.18.42:8000/legal/create_contract", 
  //       { contract_id: contractId },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "multipart/form-data",
  //         },
  //       }
  //     );
  //     console.log("Contract creation response:", response.data);
  
  //     if (response.data.status === 200) {
  //       const { pdf_file, docx_file } = response.data.result;
  //       const link = document.createElement("a");
  
  //       // Download PDF
  //       link.href = pdf_file;
  //       link.download = pdf_file.split("/").pop()!;
  //       link.click();
  
  //       // Download DOCX
  //       link.href = docx_file;
  //       link.download = docx_file.split("/").pop()!;
  //       link.click();
  
  //       toast.success("Contract downloaded successfully!");
  //       setShowConfirmationModal(true);

  //     } else {
  //       toast.error("Failed to generate contract.");
  //     }
  //   } catch (error) {
  //     console.error("Error downloading contract:", error);
  //     toast.error("An error occurred while downloading the contract.");
  //   } finally {
  //     setShowModal(false);
  //     setLoading(false);
  //   }
  // };

  return (
    <div className="relative w-full flex flex-col gap-4">
      {loading && (
        <div className="absolute inset-0 flex justify-center items-center z-[9999]">
          <Loader size="large" />
        </div>
      )}

      <div className="flex flex-col gap-2 h-[600px] overflow-y-auto">
        {messages.map((msg, index) => (
          <div key={index} className={`mb-2 flex ${msg.type === "question" ? "items-start" : "items-end"}`}>
            {msg.type === "question" && (
              <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
                <RobotIcon className="w-6 h-6 text-gray-500" size={24} />
              </div>
            )}
            {msg.type === "answer" && msg.user && (
              <div className="inline-flex items-center justify-center border border-gray-300 rounded-full p-2 mr-2">
                <UserIcon className="w-6 h-8 text-gray-500" size={24} />
              </div>
            )}
            <div className={`p-2 rounded ${msg.type === "question" ? "bg-white text-gray-800" : "bg-gray-100 text-gray-800"}`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

      {isContractReady && (
          <div className="flex justify-center mt-4">
              <Button
            className="bg-blue-500 text-white p-2 rounded-lg"
            onClick={(e) => {
              console.log("Download button clicked.");
              e.preventDefault();
              setShowModal(true);
              console.log("Modal state after click:", showModal);
            }}
          >
  Download Contract
</Button>

          </div>
        )}  

      <Textarea
        placeholder="Send a follow-up question..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="min-h-[24px] overflow-hidden resize-none rounded-lg text-base bg-muted border-none"
        rows={3}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submitFollowUp();
          }
        }}
      />

      <Button
        className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
        onClick={submitFollowUp}
        disabled={!input.trim()}
      >
        <ArrowUpIcon size={14} />
      </Button>
   
   
      {showModal && (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Download Contract</h2>
          <Button onClick={(e) => handleDownloadContract(e)} className="bg-blue-500 text-white p-2 rounded-lg">
  Confirm Download
</Button>

          <Button onClick={() => setShowModal(false)} className="bg-gray-300 text-black p-2 rounded-lg ml-2">
            Cancel
          </Button>
        </div>
      </Modal>
      
      )}
      {showConfirmationModal && (
  <Modal isOpen={showConfirmationModal} onClose={() => setShowConfirmationModal(false)}>
  <div className="p-6 flex flex-col items-center">
    <h2 className="text-xl font-bold mb-6 text-center">
      Do you wish to share this contract with another party?
    </h2>
    <div className="flex gap-6 justify-center">
      <Button
        onClick={() => {
          setContractToSend(true);
          setShowConfirmationModal(false); // Close the confirmation modal
        }}
        className="bg-blue-500 text-white px-8 py-3 text-lg rounded-lg"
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
     className="w-3/4 border p-2 rounded-lg" // Adjusted width and padding
   />
   <div className="flex gap-6 mt-6 justify-center">
     <Button
       onClick={async (e) => {
         e.preventDefault(); // Prevent page reload
         setLoading(true); 
         if (!userEmail) {
           toast.error("Please enter an email address.");
           setLoading(false); // Ensure loading is stopped if validation fails
           return;
         }
         // Email validation regex
         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
         if (!emailRegex.test(userEmail)) {
           toast.error("Please enter a valid email address.");
           setLoading(false); // Stop loading if validation fails
           return;
         }
         const token = localStorage.getItem("token");

         try {
           const response = await axios.post(
             "http://192.168.18.42:8000/legal/create_contract",
             { contract_id: apiId, email: userEmail },
             {
               headers: {
                 Authorization: `Bearer ${token}`,
                 "Content-Type": "application/json",
               },
             }
           );
           console.log("Contract creation response:", response.data);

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
           setLoading(false);
         }
       }}
       className="bg-blue-500 text-white px-6 py-3 text-lg rounded-lg"
     >
       Submit
     </Button>
     <Button
       onClick={() => setContractToSend(false)}
       className="bg-gray-300 text-black px-6 py-3 text-lg rounded-lg"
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
