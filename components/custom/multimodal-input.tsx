"use client";

import { Attachment, ChatRequestOptions, CreateMessage, Message } from "ai";
import { motion } from "framer-motion";
import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  Dispatch,
  SetStateAction,
  ChangeEvent,
} from "react";
import { toast } from "sonner";

import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
import { PreviewAttachment } from "./preview-attachment";
import useWindowSize from "./use-window-size";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import axios from "axios";
import { FollowUpQuestion } from "./followup-question";

const suggestedActions = [
  {
    title: "Help me book a flight",
    label: "from San Francisco to London",
    action: "Help me book a flight from San Francisco to London",
  },
  {
    title: "What is the status",
    label: "of flight BA142 flying tmrw?",
    action: "What is the status of flight BA142 flying tmrw?",
  },
];

export function MultimodalInput({
  input,
  setInput,
  isLoading,
  stop,
  attachments,
  setAttachments,
  messages,
  append,
  handleSubmit,
}: {
  input: string;
  setInput: (value: string) => void;
  isLoading: boolean;
  stop: () => void;
  attachments: Array<Attachment>;
  setAttachments: Dispatch<SetStateAction<Array<Attachment>>>;
  messages: Array<Message>;
  append: (
    message: Message | CreateMessage,
    chatRequestOptions?: ChatRequestOptions,
  ) => Promise<string | null | undefined>;
  handleSubmit: (
    event?: {
      preventDefault?: () => void;
    },
    chatRequestOptions?: ChatRequestOptions,
  ) => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { width } = useWindowSize();
  const [suggestedActions, setSuggestedActions] = useState<
    { title: string; label: string; action: string }[]
  >([]);
  useEffect(() => {
    if (textareaRef.current) {
      adjustHeight();
    }
  }, []);
  useEffect(() => {
    // Fetch suggested actions from the API
     const fetchSuggestedActions = async () => {
        try {
           const response = await getSuggestedActions();
          setSuggestedActions(
            response.result.map((template: { id: string; template_name: string }) => ({
             id: template.id,
                title: template.template_name,
                label: `Use the ${template.template_name} template`,
                 action: `Use template ID: ${template.id}`,
         }))
           );
          } catch (error) {
             toast.error("Failed to fetch suggested actions. Please try again!");
           }
         };
      
    fetchSuggestedActions();
     },
      []);
      const getSuggestedActions = async () => {
  try {
    const response = await axios.get(
      "http://192.168.100.12:8000/legal/get_contract_templates",
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response.data, "get templates");

    if (response.data.status !== 200) {
      throw new Error(response.data.message || "Failed to fetch templates");
    }

    return response.data;
  } catch (error: any) {
    console.error("Error fetching suggested actions:", error);
    throw error.response?.data?.error || "Failed to fetch suggested actions.";
  }
};
  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight + 0}px`;
    }
  };

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(event.target.value);
    adjustHeight();
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadQueue, setUploadQueue] = useState<Array<string>>([]);
  const [apiId, setApiId] = useState<string | null>(null);
  const submitForm = useCallback(async () => {
    const formData = new FormData();
    formData.append("input_query", input.trim()); // Send the user input
  
    try {
      const response = await axios.post(
        "http://192.168.100.12:8000/legal/legal_chat",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
  console.log(response,"tempp;laet")
      if (response.status === 200) {
        toast.success("Message submitted successfully!");
        append({
          role: "user",
          content: input,
        });
        setInput(""); // Clear the input field
      }  if (response.status === 200) {
        const { id } = response.data.result; // Extract the ID
        setApiId(id); // Set the ID to state
        toast.success("Query submitted successfully!");
      }  else {
        throw new Error("Failed to submit message");
      }
    } catch (error) {
      toast.error("Failed to submit message. Please try again!");
      console.error("Error submitting message:", error);
    }
  }, [input, append, setInput]);
  

  const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`/api/files/upload`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const { url, pathname, contentType } = data;

        return {
          url,
          name: pathname,
          contentType: contentType,
        };
      } else {
        const { error } = await response.json();
        toast.error(error);
      }
    } catch (error) {
      toast.error("Failed to upload file, please try again!");
    }
  };

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(event.target.files || []);

      setUploadQueue(files.map((file) => file.name));

      try {
        const uploadPromises = files.map((file) => uploadFile(file));
        const uploadedAttachments = await Promise.all(uploadPromises);
        const successfullyUploadedAttachments = uploadedAttachments.filter(
          (attachment) => attachment !== undefined,
        );

        setAttachments((currentAttachments) => [
          ...currentAttachments,
          ...successfullyUploadedAttachments,
        ]);
      } catch (error) {
        console.error("Error uploading files!", error);
      } finally {
        setUploadQueue([]);
      }
    },
    [setAttachments],
  );
  if (apiId) {
    // Render FollowUpQuestion if API ID is set
    return <FollowUpQuestion apiId={apiId} />;
  }
  return (
    <div className="relative w-full flex flex-col gap-4">
     {messages.length === 0 &&
        attachments.length === 0 &&
        suggestedActions.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4 w-full md:px-0 mx-auto md:max-w-[500px]">
            {suggestedActions.map((suggestedAction, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.05 * index }}
                key={index}
                className={index > 1 ? "hidden sm:block" : "block"}
              >
      <button
  onClick={async (event) => {
    event.preventDefault(); // Prevent default action to avoid reload or remount
    const inputQuery = suggestedAction.title.trim();
    if (!inputQuery) {
      toast.error("Suggested action is invalid or empty!");
      return;
    }

    const formData = new FormData();
    formData.append("input_query", inputQuery); // Send the template name

    try {
      console.log("Sending input_query:", inputQuery);
      const response = await axios.post(
        "http://192.168.100.12:8000/legal/legal_chat",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response, "API response");
      if (response.status === 200) {
        const { id } = response.data.result; // Extract the ID
        setApiId(id); // Set the ID to state
        toast.success("Query submitted successfully!");
      }else {
        throw new Error("Failed to submit template");
      }
    } catch (error) {
      console.error("Error uploading files!", error);
    }
  }}
  className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
>
  <span className="font-medium">{suggestedAction.title}</span>
  <span className="text-zinc-500 dark:text-zinc-400">
    {suggestedAction.label}
  </span>
</button>



              </motion.div>
            ))}
          </div>
        )}


      <input
        type="file"
        className="fixed -top-4 -left-4 size-0.5 opacity-0 pointer-events-none"
        ref={fileInputRef}
        multiple
        onChange={handleFileChange}
        tabIndex={-1}
      />

      {(attachments.length > 0 || uploadQueue.length > 0) && (
        <div className="flex flex-row gap-2 overflow-x-scroll">
          {attachments.map((attachment) => (
            <PreviewAttachment key={attachment.url} attachment={attachment} />
          ))}

          {uploadQueue.map((filename) => (
            <PreviewAttachment
              key={filename}
              attachment={{
                url: "",
                name: filename,
                contentType: "",
              }}
              isUploading={true}
            />
          ))}
        </div>
      )}

      <Textarea
        ref={textareaRef}
        placeholder="Send a message..."
        value={input}
        onChange={handleInput}
        className="min-h-[24px] overflow-hidden resize-none rounded-lg text-base bg-muted border-none"
        rows={3}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();

            if (isLoading) {
              toast.error("Please wait for the model to finish its response!");
            } else {
              submitForm();
            }
          }
        }}
      />

      {isLoading ? (
        <Button
          className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
          onClick={(event) => {
            event.preventDefault();
            stop();
          }}
        >
          <StopIcon size={14} />
        </Button>
      ) : (
        <Button
          className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
          onClick={(event) => {
            event.preventDefault();
            submitForm();
          }}
          disabled={input.length === 0 || uploadQueue.length > 0}
        >
          <ArrowUpIcon size={14} />
        </Button>
      )}

      <Button
        className="rounded-full p-1.5 h-fit absolute bottom-2 right-10 m-0.5 dark:border-zinc-700"
        onClick={(event) => {
          event.preventDefault();
          fileInputRef.current?.click();
        }}
        variant="outline"
        disabled={isLoading}
      >
        <PaperclipIcon size={14} />
      </Button>
    </div>
  );
}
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
//   const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);

//   useEffect(() => {
//     if (textareaRef.current) {
//       adjustHeight();
//     }
//   }, []);
//   const [suggestedActions, setSuggestedActions] = useState<
//   Array<{ id: string; title: string; label: string; action: string }>
// >([]);
// useEffect(() => {
//   const fetchSuggestedActions = async () => {
//     try {
//       const response = await getSuggestedActions();
//       setSuggestedActions(
//         response.result.map((template: { id: string; template_name: string }) => ({
//           id: template.id,
//           title: template.template_name,
//           label: `Use the ${template.template_name} template`,
//           action: `Use template ID: ${template.id}`,
//         }))
//       );
//     } catch (error) {
//       toast.error("Failed to fetch suggested actions. Please try again!");
//     }
//   };

//   fetchSuggestedActions();
// }, []);


// const getSuggestedActions = async () => {
//   try {
//     const response = await axios.get(
//       "http://192.168.100.12:8000/legal/get_contract_templates",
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

//   // const submitForm = useCallback(() => {
//   //   handleSubmit(undefined, {
//   //     experimental_attachments: attachments,
//   //   });

//   //   setAttachments([]);

//   //   if (width && width > 768) {
//   //     textareaRef.current?.focus();
//   //   }
//   // }, [attachments, handleSubmit, setAttachments, width]);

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
//   const submitForm = useCallback(async () => {
//     if (!input.trim() && suggestedActions.length > 0 && !selectedTemplateId) {
//       toast.error("Please select a template or enter your query to proceed.");
//       return;
//     }
  
//     if (!selectedTemplateId) {
//       toast.error("Please select a template.");
//       return;
//     }
  
//     try {
//       const token = localStorage.getItem("token"); // Retrieve token from localStorage
//       if (!token) {
//         toast.error("User is not authenticated. Please log in again.");
//         return;
//       }
//   console.log(token ,"token")
//       const formData = new FormData();
  
//       // If there are files, append them to formData (assuming you have file input handling)
//       // attachments.forEach((attachment) => {
//       //   formData.append("file", attachment);
//       // });
  
//       // Append id and input_query to the form data
//       formData.append("id", selectedTemplateId); // Selected template ID
//       formData.append("input_query", input.trim()); // User input query
  
//       // Make the API request
//       const response = await axios.post(
//         "http://192.168.100.12:8000/legal/legal_chat",
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
//   console.log(response, "submited form")
//       if (response.data.status === 200) {
//         toast.success("Request submitted successfully!");
//       } else {
//         toast.error(response.data?.message || "Failed to submit the request. Please try again.");
//       }
//     } catch (error: any) {
//       toast.error("An error occurred while submitting the request. Please try again.");
//     }
  
//     setInput(""); // Clear input after submitting
//     setAttachments([]); // Clear attachments after submitting
//   }, [input, selectedTemplateId, setAttachments, attachments]);
  
  
  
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

//   return (
//     <div className="relative w-full flex flex-col gap-4">
//       {messages.length === 0 &&
//         attachments.length === 0 &&
//         uploadQueue.length === 0 && (
//           <div className="grid sm:grid-cols-2 gap-4 w-full md:px-0 mx-auto md:max-w-[500px]">
//          {suggestedActions.map((suggestedAction, index) => (
//   <motion.div
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     exit={{ opacity: 0, y: 20 }}
//     transition={{ delay: 0.05 * index }}
//     key={index}
//     className={index > 1 ? "hidden sm:block" : "block"}
//   >
//     <button
//       onClick={() => {
//         setSelectedTemplateId(suggestedAction.id); 
//         append({
//           role: "user",
//           content: suggestedAction.action,
//         });
//         toast.success(`Template selected: ${suggestedAction.title}  please enter and submit query to proceed.`); // Show toast
//       }}
//       className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
//     >
//       <span className="font-medium">{suggestedAction.title}</span>
//       <span className="text-zinc-500 dark:text-zinc-400">
//         {suggestedAction.label}
//       </span>
//     </button>
//   </motion.div>
// ))}

//           </div>
//         )}
// {/* file attachment */}
//       {/* <input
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
//       )} */}
// {/* file attachment */}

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
//           disabled={!selectedTemplateId || isLoading}
//           onClick={(event) => {
//             event.preventDefault();
//             submitForm();
//           }}
//         >
//           <StopIcon size={14} />
//         </Button>
//       ) : (
//         <Button
//   className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//   onClick={(event) => {
//     event.preventDefault();
//     submitForm(); // Call submit form when the button is clicked
//   }}
//   disabled={(!selectedTemplateId && input.length === 0) || isLoading} // Disable if no input or template is selected
// >
//   <ArrowUpIcon size={14} />
// </Button>

//         // <Button
//         //   className="rounded-full p-1.5 h-fit absolute bottom-2 right-2 m-0.5 text-white"
//         //   onClick={(event) => {
//         //     event.preventDefault();
//         //     submitForm();
//         //   }}
//         //   disabled={input.length === 0 || uploadQueue.length > 0}
//         // >
//         //   <ArrowUpIcon size={14} />
//         // </Button>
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
