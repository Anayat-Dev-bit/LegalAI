// "use client";

// import { Attachment, ChatRequestOptions, CreateMessage, Message } from "ai";
// import { motion } from "framer-motion";
// import React, {
//   useRef,
//   useEffect,
//   useState,
//   useCallback,
//   Dispatch,
//   SetStateAction,
//   ChangeEvent,
// } from "react";
// import { toast } from "sonner";

// import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
// import { PreviewAttachment } from "./preview-attachment";
// import useWindowSize from "./use-window-size";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import axios from "axios";
// import { FollowUpQuestion } from "./followup-question";
// import Loader from "../ui/loader";


// export function MultimodalInput({
//   input,
//   setInput,
//   isLoading,
//   stop,
//   attachments,
//   setAttachments,
//   messages,
//   append,
//   handleSubmit,
// }: {
//   input: string;
//   setInput: (value: string) => void;
//   isLoading: boolean;
//   stop: () => void;
//   attachments: Array<Attachment>;
//   setAttachments: Dispatch<SetStateAction<Array<Attachment>>>;
//   messages: Array<Message>;
//   append: (
//     message: Message | CreateMessage,
//     chatRequestOptions?: ChatRequestOptions,
//   ) => Promise<string | null | undefined>;
//   handleSubmit: (
//     event?: {
//       preventDefault?: () => void;
//     },
//     chatRequestOptions?: ChatRequestOptions,
//   ) => void;
// }) {
//   const textareaRef = useRef<HTMLTextAreaElement>(null);
//   const { width } = useWindowSize();
//   const [suggestedActions, setSuggestedActions] = useState<
//     { title: string; label: string; action: string }[]
//   >([]);
//   const [submitLoading, setSubmitLoading] = useState(false);
//   useEffect(() => {
//     if (textareaRef.current) {
//       adjustHeight();
//     }
//   }, []);
//   useEffect(() => {
//     // Fetch suggested actions from the API
//      const fetchSuggestedActions = async () => {
//         try {
//            const response = await getSuggestedActions();
//           setSuggestedActions(
//             response.result.map((template: { id: string; template_name: string }) => ({
//              id: template.id,
//                 title: template.template_name,
//                 label: `Use the ${template.template_name} template`,
//                  action: `Use template ID: ${template.id}`,
//          }))
//            );
//           } catch (error) {
//              toast.error("Failed to fetch suggested actions. Please try again!");
//            }
//          };
      
//     fetchSuggestedActions();
//      },
//       []);
//       const getSuggestedActions = async () => {
//   try {
//     const response = await axios.get(
//       "http://192.168.18.14:8002/legal/get_contract_templates",
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     console.log(response.data, "get templates");

//     if (response.data.status !== 200) {
//       throw new Error(response.data.message || "Failed to fetch templates");
//     }

//     return response.data;
//   } catch (error: any) {
//     console.error("Error fetching suggested actions:", error);
//     throw error.response?.data?.error || "Failed to fetch suggested actions.";
//   }
// };
//   const adjustHeight = () => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto";
//       textareaRef.current.style.height = `${textareaRef.current.scrollHeight + 0}px`;
//     }
//   };

//   const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
//     setInput(event.target.value);
//     adjustHeight();
//   };

//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [uploadQueue, setUploadQueue] = useState<Array<string>>([]);
//   const [apiId, setApiId] = useState<string | null>(null);
//   const submitForm = useCallback(async () => {
//     setSubmitLoading(true); // Show loader

//     const formData = new FormData();
//     formData.append("input_query", input.trim()); // Send the user input
  
//     try {
//       const response = await axios.post(
//         "http://192.168.100.12:8001/legal/legal_chat",
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//   console.log(response,"tempp;laet")
//       if (response.status === 200) {
//         toast.success("Message submitted successfully!");
//         append({
//           role: "user",
//           content: input,
//         });
//         setInput(""); // Clear the input field
//       }  if (response.status === 200) {
//         const { id } = response.data.result; // Extract the ID
//         setApiId(id); // Set the ID to state
//         toast.success("Query submitted successfully!");
//       }  else {
//         throw new Error("Failed to submit message");
//       }
//     } catch (error) {
//       toast.error("Failed to submit message. Please try again!");
//       console.error("Error submitting message:", error);
//     }finally {
//       setSubmitLoading(false); // Hide loader
//     }
//   }, [input, append, setInput]);
  

//   const uploadFile = async (file: File) => {
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const response = await fetch(`/api/files/upload`, {
//         method: "POST",
//         body: formData,
//       });

//       if (response.ok) {
//         const data = await response.json();
//         const { url, pathname, contentType } = data;

//         return {
//           url,
//           name: pathname,
//           contentType: contentType,
//         };
//       } else {
//         const { error } = await response.json();
//         toast.error(error);
//       }
//     } catch (error) {
//       toast.error("Failed to upload file, please try again!");
//     }
//   };

//   const handleFileChange = useCallback(
//     async (event: ChangeEvent<HTMLInputElement>) => {
//       const files = Array.from(event.target.files || []);

//       setUploadQueue(files.map((file) => file.name));

//       try {
//         const uploadPromises = files.map((file) => uploadFile(file));
//         const uploadedAttachments = await Promise.all(uploadPromises);
//         const successfullyUploadedAttachments = uploadedAttachments.filter(
//           (attachment) => attachment !== undefined,
//         );

//         setAttachments((currentAttachments) => [
//           ...currentAttachments,
//           ...successfullyUploadedAttachments,
//         ]);
//       } catch (error) {
//         console.error("Error uploading files!", error);
//       } finally {
//         setUploadQueue([]);
//       }
//     },
//     [setAttachments],
//   );
//   if (apiId) {
//     return <FollowUpQuestion apiId={apiId} />;
//   }
//   return (
//     <div className="relative w-full flex flex-col gap-4">
//        {submitLoading && (
//       <div className="absolute inset-0  flex justify-center items-center z-50">
//         <Loader size="large" /> {/* Replace with your Loader component */}
//       </div>
//     )}
//      {messages.length === 0 &&
//         attachments.length === 0 &&
//         suggestedActions.length > 0 && (
//           <div className="grid sm:grid-cols-2 gap-4 w-full md:px-0 mx-auto md:max-w-[500px]">
//             {suggestedActions.map((suggestedAction, index) => (
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 20 }}
//                 transition={{ delay: 0.05 * index }}
//                 key={index}
//                 className={index > 1 ? "hidden sm:block" : "block"}
//               >
//       <button
//   onClick={async (event) => {
//     event.preventDefault(); // Prevent default action to avoid reload or remount
//     setSubmitLoading(true); // Show loader

//     const inputQuery = suggestedAction.title.trim();
//     if (!inputQuery) {
//       toast.error("Suggested action is invalid or empty!");
//       setSubmitLoading(false);
//       return;
//     }

//     const formData = new FormData();
//     formData.append("input_query", inputQuery); // Send the template name

//     try {
//       console.log("Sending input_query:", inputQuery);
//       const response = await axios.post(
//         "http://192.168.100.12:8001/legal/legal_chat",
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//       console.log(response, "API response");
//       if (response.status === 200) {
//         const { id } = response.data.result; // Extract the ID
//         setApiId(id); // Set the ID to state
//         toast.success("Query submitted successfully!");
//       }else {
//         throw new Error("Failed to submit template");
//       }
//     } catch (error) {
//       console.error("Error uploading files!", error);
//     }finally {
//       setSubmitLoading(false); // Hide loader
//     }
//   }}
//   className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
// >
//   <span className="font-medium">{suggestedAction.title}</span>
//   <span className="text-zinc-500 dark:text-zinc-400">
//     {suggestedAction.label}
//   </span>
// </button>



//               </motion.div>
//             ))}
//           </div>
//         )}


//       <input
//         type="file"
//         className="fixed -top-4 -left-4 size-0.5 opacity-0 pointer-events-none"
//         ref={fileInputRef}
//         multiple
//         onChange={handleFileChange}
//         tabIndex={-1}
//       />

//       {(attachments.length > 0 || uploadQueue.length > 0) && (
//         <div className="flex flex-row gap-2 overflow-x-scroll">
//           {attachments.map((attachment) => (
//             <PreviewAttachment key={attachment.url} attachment={attachment} />
//           ))}

//           {uploadQueue.map((filename) => (
//             <PreviewAttachment
//               key={filename}
//               attachment={{
//                 url: "",
//                 name: filename,
//                 contentType: "",
//               }}
//               isUploading={true}
//             />
//           ))}
//         </div>
//       )}

//       <Textarea
//         ref={textareaRef}
//         placeholder="Send a message..."
//         value={input}
//         onChange={handleInput}
//         className="min-h-[24px] overflow-hidden resize-none rounded-lg text-base bg-muted border-none"
//         rows={3}
//         onKeyDown={(event) => {
//           if (event.key === "Enter" && !event.shiftKey) {
//             event.preventDefault();

//             if (isLoading) {
//               toast.error("Please wait for the model to finish its response!");
//             } else {
//               submitForm();
//             }
//           }
//         }}
//       />

//       {isLoading ? (
//         <Button
//           className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//           onClick={(event) => {
//             event.preventDefault();
//             stop();
//           }}
//         >
//           <StopIcon size={14} />
//         </Button>
//       ) : (
//         <Button
//           className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//           onClick={(event) => {
//             event.preventDefault();
//             submitForm();
//           }}
//           disabled={input.length === 0 || uploadQueue.length > 0}
//         >
//           <ArrowUpIcon size={14} />
//         </Button>
//       )}

//       <Button
//         className="rounded-full p-1.5 h-fit absolute bottom-2 right-10 m-0.5 dark:border-zinc-700"
//         onClick={(event) => {
//           event.preventDefault();
//           fileInputRef.current?.click();
//         }}
//         variant="outline"
//         disabled={isLoading}
//       >
//         <PaperclipIcon size={14} />
//       </Button>
//     </div>
//   );
// }






// "use client";

// import { Attachment, ChatRequestOptions, CreateMessage, Message } from "ai";
// import { motion } from "framer-motion";
// import React, {
//   useRef,
//   useEffect,
//   useState,
//   useCallback,
//   Dispatch,
//   SetStateAction,
//   ChangeEvent,
// } from "react";
// import { toast } from "sonner";
// import axios from "axios";

// import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
// import { PreviewAttachment } from "./preview-attachment";
// import useWindowSize from "./use-window-size";
// import { Button } from "../ui/button";
// import { Textarea } from "../ui/textarea";
// import { FollowUpQuestion } from "./followup-question";
// import Loader from "../ui/loader";

// export function MultimodalInput({
//   input,
//   setInput,
//   isLoading,
//   stop,
//   attachments,
//   setAttachments,
//   messages,
//   append,
//   handleSubmit,
// }: {
//   input: string;
//   setInput: (value: string) => void;
//   isLoading: boolean;
//   stop: () => void;
//   attachments: Array<Attachment>;
//   setAttachments: Dispatch<SetStateAction<Array<Attachment>>>;
//   messages: Array<Message>;
//   append: (
//     message: Message | CreateMessage,
//     chatRequestOptions?: ChatRequestOptions,
//   ) => Promise<string | null | undefined>;
//   handleSubmit: (
//     event?: {
//       preventDefault?: () => void;
//     },
//     chatRequestOptions?: ChatRequestOptions,
//   ) => void;
// }) {
//   const textareaRef = useRef<HTMLTextAreaElement>(null);
//   const { width } = useWindowSize();
//   const [suggestedActions, setSuggestedActions] = useState<
//     { title: string; label: string; action: string }[]
//   >([]);
//   const [submitLoading, setSubmitLoading] = useState(false);
//   const [ws, setWs] = useState<WebSocket | null>(null);
//   const [apiId, setApiId] = useState<string | null>(null);

//   useEffect(() => {
//     const connectWebSocket = () => {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         console.error("No token found. Please log in again.");
//         return;
//       }
  
//       const wsUrl = `ws://192.168.18.42:8002/ws/legal_contract_chat/${token}`;
//       const websocket = new WebSocket(wsUrl);
  
//       websocket.onopen = () => {
//         console.log("WebSocket connection established");
//         setWs(websocket);
      
//         // Send a ping message every 30 seconds to keep the connection alive
//         const pingInterval = setInterval(() => {
//           if (websocket.readyState === WebSocket.OPEN) {
//             console.log("Sending ping to keep WebSocket connection alive");
//             websocket.send(JSON.stringify({ type: "ping" })); // Only send a ping
//           }
//         }, 30000);
      
//         return () => clearInterval(pingInterval);
//       };
  
//       websocket.onmessage = (event) => {
//         console.log("WebSocket message received:", event.data);
//         const data = JSON.parse(event.data);
      
//         if (data.result === "Authenticated") {
//           console.log("WebSocket authenticated successfully:", data.username);
//         } else if (data.question_id) {
//           console.log("Received question from backend:", data.question);
//         } else if (data.status === "error") {
//           console.error("WebSocket error:", data.message);
//         } else if (data.id) {
//           console.log("Received API ID:", data.question_id);
//           setApiId(data.question_id);
//         } else {
//           console.warn("Unknown WebSocket message:", data);
//         }
//       };
  
//       websocket.onclose = (event) => {
//         console.log("WebSocket connection closed");
//         console.log("Close event code:", event.code);
//         console.log("Close event reason:", event.reason);
//         console.log("Close event wasClean:", event.wasClean);
//         setWs(null);
      
//         setTimeout(() => {
//           console.log("Reconnecting WebSocket...");
//           connectWebSocket();
//         }, 5000);
//       };
  
//       websocket.onclose = (event) => {
//         console.log("WebSocket connection closed");
//         console.log("Close event code:", event.code);
//         console.log("Close event reason:", event.reason);
//         console.log("Close event wasClean:", event.wasClean);
//         setWs(null);
      
//         setTimeout(() => {
//           console.log("Reconnecting WebSocket...");
//           connectWebSocket();
//         }, 5000);
//       };
//     };
  
//     connectWebSocket();
//   }, []);

//   useEffect(() => {
//     if (textareaRef.current) {
//       adjustHeight();
//     }
//   }, []);

//   useEffect(() => {
//     const fetchSuggestedActions = async () => {
//       try {
//         const response = await getSuggestedActions();
//         setSuggestedActions(
//           response.result.map((template: { id: string; template_name: string }) => ({
//             id: template.id,
//             title: template.template_name,
//             label: `Use the ${template.template_name} template`,
//             action: `Use template ID: ${template.id}`,
//           }))
//         );
//       } catch (error) {
//         toast.error("Failed to fetch suggested actions. Please try again!");
//       }
//     };

//     fetchSuggestedActions();
//   }, []);

//   const getSuggestedActions = async () => {
//     try {
//       const response = await axios.get(
//         "http://192.168.18.42:8002/legal/get_contract_templates",
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       console.log(response.data, "get templates");

//       if (response.data.status !== 200) {
//         throw new Error(response.data.message || "Failed to fetch templates");
//       }

//       return response.data;
//     } catch (error: any) {
//       console.error("Error fetching suggested actions:", error);
//       throw error.response?.data?.error || "Failed to fetch suggested actions.";
//     }
//   };

//   const adjustHeight = () => {
//     if (textareaRef.current) {
//       textareaRef.current.style.height = "auto";
//       textareaRef.current.style.height = `${textareaRef.current.scrollHeight + 0}px`;
//     }
//   };

//   const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
//     setInput(event.target.value);
//     adjustHeight();
//   };

//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const [uploadQueue, setUploadQueue] = useState<Array<string>>([]);

//   const submitForm = useCallback(async () => {
//     setSubmitLoading(true);
  
//     if (ws) {
//       console.log("Sending input query to WebSocket:", input.trim());
//       ws.send(JSON.stringify({ input_query: input.trim() }));
//     } else {
//       console.error("WebSocket is not connected");
//     }
  
//     setSubmitLoading(false);
//   }, [input, ws]);

//   const uploadFile = async (file: File) => {
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const response = await fetch(`/api/files/upload`, {
//         method: "POST",
//         body: formData,
//       });

//       if (response.ok) {
//         const data = await response.json();
//         const { url, pathname, contentType } = data;

//         return {
//           url,
//           name: pathname,
//           contentType: contentType,
//         };
//       } else {
//         const { error } = await response.json();
//         toast.error(error);
//       }
//     } catch (error) {
//       toast.error("Failed to upload file, please try again!");
//     }
//   };

//   const handleFileChange = useCallback(
//     async (event: ChangeEvent<HTMLInputElement>) => {
//       const files = Array.from(event.target.files || []);

//       setUploadQueue(files.map((file) => file.name));

//       try {
//         const uploadPromises = files.map((file) => uploadFile(file));
//         const uploadedAttachments = await Promise.all(uploadPromises);
//         const successfullyUploadedAttachments = uploadedAttachments.filter(
//           (attachment) => attachment !== undefined,
//         );

//         setAttachments((currentAttachments) => [
//           ...currentAttachments,
//           ...successfullyUploadedAttachments,
//         ]);
//       } catch (error) {
//         console.error("Error uploading files!", error);
//       } finally {
//         setUploadQueue([]);
//       }
//     },
//     [setAttachments],
//   );

//   if (apiId) {
//     return <FollowUpQuestion apiId={apiId} />;
//   }

//   return (
//     <div className="relative w-full flex flex-col gap-4">
//       {submitLoading && (
//         <div className="absolute inset-0 flex justify-center items-center z-50">
//           <Loader size="large" />
//         </div>
//       )}
//       {messages.length === 0 &&
//         attachments.length === 0 &&
//         suggestedActions.length > 0 && (
//           <div className="grid sm:grid-cols-2 gap-4 w-full md:px-0 mx-auto md:max-w-[500px]">
//             {suggestedActions.map((suggestedAction, index) => (
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 20 }}
//                 transition={{ delay: 0.05 * index }}
//                 key={index}
//                 className={index > 1 ? "hidden sm:block" : "block"}
//               >
//                 <button
//                   onClick={async (event) => {
//                     event.preventDefault();
//                     setSubmitLoading(true);
//                     console.log("Submit button clicked");

//                     const inputQuery = suggestedAction.title.trim();
//                     if (!inputQuery) {
//                       toast.error("Suggested action is invalid or empty!");
//                       setSubmitLoading(false);
//                       return;
//                     }
//                     console.log("inputQuery", inputQuery);

//                     if (ws) {
//                       ws.send(JSON.stringify({ input_query: inputQuery }));
//                     }

//                     setSubmitLoading(false);
//                   }}
//                   className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
//                 >
//                   <span className="font-medium">{suggestedAction.title}</span>
//                   <span className="text-zinc-500 dark:text-zinc-400">
//                     {suggestedAction.label}
//                   </span>
//                 </button>
//               </motion.div>
//             ))}
//           </div>
//         )}

//       <input
//         type="file"
//         className="fixed -top-4 -left-4 size-0.5 opacity-0 pointer-events-none"
//         ref={fileInputRef}
//         multiple
//         onChange={handleFileChange}
//         tabIndex={-1}
//       />

//       {(attachments.length > 0 || uploadQueue.length > 0) && (
//         <div className="flex flex-row gap-2 overflow-x-scroll">
//           {attachments.map((attachment) => (
//             <PreviewAttachment key={attachment.url} attachment={attachment} />
//           ))}

//           {uploadQueue.map((filename) => (
//             <PreviewAttachment
//               key={filename}
//               attachment={{
//                 url: "",
//                 name: filename,
//                 contentType: "",
//               }}
//               isUploading={true}
//             />
//           ))}
//         </div>
//       )}

//       <Textarea
//         ref={textareaRef}
//         placeholder="Send a message..."
//         value={input}
//         onChange={handleInput}
//         className="min-h-[24px] overflow-hidden resize-none rounded-lg text-base bg-muted border-none"
//         rows={3}
//         onKeyDown={(event) => {
//           if (event.key === "Enter" && !event.shiftKey) {
//             event.preventDefault();

//             if (isLoading) {
//               toast.error("Please wait for the model to finish its response!");
//             } else {
//               submitForm();
//             }
//           }
//         }}
//       />

//       {isLoading ? (
//         <Button
//           className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//           onClick={(event) => {
//             event.preventDefault();
//             stop();
//           }}
//         >
//           <StopIcon size={14} />
//         </Button>
//       ) : (
//         <Button
//           className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//           onClick={(event) => {
//             event.preventDefault();
//             submitForm();
//           }}
//           disabled={input.length === 0 || uploadQueue.length > 0}
//         >
//           <ArrowUpIcon size={14} />
//         </Button>
//       )}

//       <Button
//         className="rounded-full p-1.5 h-fit absolute bottom-2 right-10 m-0.5 dark:border-zinc-700"
//         onClick={(event) => {
//           event.preventDefault();
//           fileInputRef.current?.click();
//         }}
//         variant="outline"
//         disabled={isLoading}
//       >
//         <PaperclipIcon size={14} />
//       </Button>
//     </div>
//   );
// }



"use client";

import { useState, useEffect } from "react";
import { FollowUpQuestion } from "./followup-question";
import axios from "axios";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";
import { motion } from "framer-motion";
import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
import { Button } from "../ui/button";

export function MultimodalInput() {
  const [apiId, setApiId] = useState<string | null>(null);
  const [inputQuery, setInputQuery] = useState<string>("");
  const [suggestedActions, setSuggestedActions] = useState<
    { id: string; title: string; label: string; action: string }[]
  >([]);

  // Fetch suggested actions from the backend
  useEffect(() => {
    const fetchSuggestedActions = async () => {
      try {
        const response = await axios.get(
          "http://192.168.18.42:8002/legal/get_contract_templates",
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response.data.status === 200) {
          setSuggestedActions(
            response.data.result.map((template: { id: string; template_name: string }) => ({
              id: template.id,
              title: template.template_name,
              label: `Use the ${template.template_name} template`,
              action: `Use template ID: ${template.id}`,
            }))
          );
        } else {
          throw new Error(response.data.message || "Failed to fetch templates");
        }
      } catch (error) {
        toast.error("Failed to fetch suggested actions. Please try again!");
      }
    };

    fetchSuggestedActions();
  }, []);

  const handleSuggestedActionClick = (query: string) => {
    setInputQuery(query);
    setApiId(Date.now().toString()); // Generate a unique ID for the session
  };

  const handleTextAreaSubmit = (query: string) => {
    setInputQuery(query);
    setApiId(Date.now().toString()); // Generate a unique ID for the session
  };

  return (
    <div>
      {apiId ? (
        <FollowUpQuestion  inputQuery={inputQuery} />
      ) : (
        <div >
          
          {/* Render suggested actions */}
                <div className="grid sm:grid-cols-2 gap-4 w-full md:px-0 mx-auto md:max-w-[500px] mt-10"style={{overflowY:"auto"}}>

          {suggestedActions.map((action, index) => (
             <motion.div
                      initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, y: 20 }}
                            transition={{ delay: 0.05 * index }}
                          key={index}
                        className={index > 1 ? "hidden sm:block" : "block"}
                           >
            <button
              key={index}
              onClick={() => handleSuggestedActionClick(action.title)}
              className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
            >
              <span className="font-medium">{action.title}</span>
              <span className="text-zinc-500 dark:text-zinc-400">
                {action.label}
              </span>
            </button>
            </motion.div>
          ))}
</div>
          {/* Render text area and submit button */}
            <div className="mt-2">
                       <Textarea
            placeholder="Type your query..."
            onChange={(e) => setInputQuery(e.target.value)}
            className="min-h-[24px] overflow-hidden resize-none rounded-lg text-base bg-muted border-none"
            />
        <Button
            onClick={() => handleTextAreaSubmit(inputQuery)}
          className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
          >
            <ArrowUpIcon size={14} />
          </Button>
        
          </div>
          </div>
      )}
    </div>
  );
}