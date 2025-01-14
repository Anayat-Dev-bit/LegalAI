import React, { useRef, useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { ArrowUpIcon, RobotIcon, UserIcon } from "./icons";  // Assuming UserIcon is available

interface FollowUpQuestionProps {
  apiId: number;
}

export function FollowUpQuestion({ apiId }: FollowUpQuestionProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [input, setInput] = useState<string>("");
  const [messages, setMessages] = useState<
    Array<{ id: number; type: "question" | "answer"; text: string; user?: boolean }>
  >([]);
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    if (textareaRef.current) {
      adjustHeight();
    }

    // Initialize WebSocket
    const token = localStorage.getItem("token");
    const wsUrl = `ws://192.168.100.12:8002/ws/answer_followup_questions/${token}`;

    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      console.log("WebSocket connected!");
      // Send the API ID
      ws.send(JSON.stringify({ id: apiId }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log("Message from server:", data);  // Log to see the full message from the server

      if (data.question_id && data.question) {
        // Add the question to the messages list
        setMessages((prev) => [
          ...prev,
          { id: data.question_id, type: "question", text: data.question },
        ]);
      } else if (data.question_id && data.answer) {
        // Check if answer exists and add it to messages list
        setMessages((prev) => [
          ...prev,
          { id: data.question_id, type: "answer", text: data.answer },
        ]);
      } else {
        console.error("Unexpected data format:", data);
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

    // Cleanup WebSocket on unmount
    return () => {
      ws.close();
    };
  }, [apiId]);

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    adjustHeight();
  };

  const submitFollowUp = useCallback(() => {
    if (!websocket || websocket.readyState !== WebSocket.OPEN) {
      toast.error("WebSocket is not connected!");
      return;
    }

    const payload = { question_id: messages[messages.length - 1]?.id, answer: input.trim() };
    console.log("Sending payload:", payload);

    websocket.send(JSON.stringify(payload));

    // Start a timeout for server response
    const timeout = setTimeout(() => {
      toast.error("No response from server!");
    }, 5000);

    const handleResponse = (event: MessageEvent) => {
      clearTimeout(timeout);
      const data = JSON.parse(event.data);
      console.log("Message from server:", data);  // Log to check if the server response contains an answer

      if (data.answer) {
        setMessages((prev) => [
          ...prev,
          { id: payload.question_id, type: "answer", text: data.answer },
        ]);
      } else {
        // toast.error("Invalid response from server!");
      }
    };

    console.log("Latest question ID:", messages[messages.length - 1]?.id);
    if (websocket.readyState !== WebSocket.OPEN) {
      console.error("WebSocket not open. State:", websocket.readyState);
      toast.error("WebSocket is not connected!");
      return;
    }

    console.log("Sending payload:", payload);
    console.log("WebSocket readyState:", websocket.readyState);

    // Attach a one-time event listener for the response
    websocket.addEventListener("message", handleResponse, { once: true });

    // Save user's answer locally with the same format
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), type: "answer", text: input.trim(), user: true },  // Adding user icon
    ]);

    setInput(""); // Clear input after sending
  }, [websocket, input, messages]);

  return (
    <div className="relative w-full flex flex-col gap-4">
      <div className="flex flex-col gap-2">
      {messages.map((msg, index) => (
  <div
    key={index}
    className={`mb-2 flex ${msg.type === "question" ? "items-start" : "items-end"}`}
  >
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
    <div
      className={`p-2 rounded ${
        msg.type === "question" ? "bg-white-100 text-gray-800" : "bg-gray-100 text-gray-800"
      }`}
    >
      {msg.text}
    </div>
  </div>
))}

      </div>

      <Textarea
        ref={textareaRef}
        placeholder="Send a follow-up question..."
        value={input}
        onChange={handleInput}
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
        onClick={(e) => {
          e.preventDefault();
          submitFollowUp();
        }}
        disabled={!input.trim()}
      >
        <ArrowUpIcon size={14} />
      </Button>
    </div>
    
  );
}


// "use client";

// import React, { useRef, useEffect, useState, useCallback } from "react";
// import { toast } from "sonner";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import { ArrowUpIcon, RobotIcon , UserIcon } from "./icons";

// interface FollowUpQuestionProps {
//   apiId: number;
// }

// export function FollowUpQuestion({ apiId }: FollowUpQuestionProps) {
//   const textareaRef = useRef<HTMLTextAreaElement>(null);
//   const [input, setInput] = useState<string>("");
//   const [messages, setMessages] = useState<
//     Array<{ id: number; type: "question" | "answer"; text: string }>
//   >([]);
//   const [websocket, setWebSocket] = useState<WebSocket | null>(null);

//   useEffect(() => {
//     if (textareaRef.current) {
//       adjustHeight();
//     }

//     // Initialize WebSocket
//     const token = localStorage.getItem("token");
//     const wsUrl = `ws://192.168.100.12:8002/ws/answer_followup_questions/${token}`;

//     const ws = new WebSocket(wsUrl);

//     ws.onopen = () => {
//       console.log("WebSocket connected!");
//       // Send the API ID
//       ws.send(JSON.stringify({ id: apiId }));
//     };

//     ws.onmessage = (event) => {
//       const data = JSON.parse(event.data);
//       console.log("Message from server:", data);

//       if (data.question_id && data.question) {
//         // Add the question to the messages list
//         setMessages((prev) => [
//           ...prev,
//           { id: data.question_id, type: "question", text: data.question },
//         ]);
//       } else if (data.question_id && data.answer) {
//         // Add the answer to the messages list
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
//       toast.error("WebSocket connection failed!");
//     };

//     ws.onclose = () => {
//       console.log("WebSocket disconnected!");
//     };

//     setWebSocket(ws);

//     // Cleanup WebSocket on unmount
//     return () => {
//       ws.close();
//     };
//   }, [apiId]);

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
//       console.log("Message from server:", data);

//       if (data.answer) {
//         setMessages((prev) => [
//           ...prev,
//           { id: payload.question_id, type: "answer", text: data.answer },
//         ]);
//       } else {
//         toast.error("Invalid response from server!");
//       }
//     };
//     console.log("Latest question ID:", messages[messages.length - 1]?.id);
//     if (websocket.readyState !== WebSocket.OPEN) {
//         console.error("WebSocket not open. State:", websocket.readyState);
//         toast.error("WebSocket is not connected!");
//         return;
//      }
//      console.log("Sending payload:", payload);
//      console.log("WebSocket readyState:", websocket.readyState);
          
//     // Attach a one-time event listener for the response
//     websocket.addEventListener("message", handleResponse, { once: true });
//     setInput(""); // Clear input after sending
//   }, [websocket, input, messages]);

//   return (
//     <div className="relative w-full flex flex-col gap-4">
//       <div className="flex flex-col gap-2">
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.type === "question" ? "items-start" : "items-end"
//             }`}
//           >
//             {msg.type === "question" && (
//               <RobotIcon className="w-6 h-6 mr-2 text-gray-500" />
//             )}
//             {msg.type === "answer"  && (
//               <UserIcon className="w-6 h-6 mr-2 text-blue-500" />  // Display user's icon
//             )}
//             <div
//               className={`p-2 rounded-lg ${
//                 msg.type === "question"
//                   ? "bg-gray-100 text-gray-800"
//                   : "bg-blue-500 text-white"
//               }`}
//             >
//               {msg.text}
//             </div>
//           </div>
//         ))}
//       </div>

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
//     </div>
//   );
// }





