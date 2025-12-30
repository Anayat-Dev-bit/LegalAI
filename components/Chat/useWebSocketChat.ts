"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRef } from "react";
import { useRouter } from "next/navigation";

interface WSMessage {
  id: number;
  text: string;
  user: boolean;
  created_at: string;
}

interface UseWebSocketChatReturn {
  input: string;
  setInput: (value: string) => void;
  messages: WSMessage[];
  setMessages: (
    value: WSMessage[] | ((prev: WSMessage[]) => WSMessage[])
  ) => void;
  websocket: WebSocket | null;
  setWebSocket: (value: WebSocket | null) => void;
  sendMessage: () => void;
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
}

export default function useWebSocketChat(
  chatId?: string | number
): UseWebSocketChatReturn {
  const [messages, setMessages] = useState<WSMessage[]>([]);
  const [websocket, setWebSocket] = useState<WebSocket | null>(null);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const chatIdRef = useRef<string | number | null>(chatId ?? null);
  const router = useRouter();

  const sendMessage = (): void => {
    if (!input.trim()) {
      toast.error("Message cannot be empty");
      return;
    }

    // If chat_id is not yet generated, block sending second message
    if (!chatIdRef.current) {
      toast("Creating new chat, please wait...");
      return;
    }

    const userMsg: WSMessage = {
      id: Date.now(),
      text: input.trim(),
      user: true,
      created_at: new Date().toISOString(),
    };

    // Add user message locally
    setMessages((prev) => [...prev, userMsg]);

    const payload: Record<string, string | number> = {
      input_query: input.trim(),
      id: chatIdRef.current, // guaranteed to exist
    };

    setInput("");
    setIsLoading(true);

    if (!websocket || websocket.readyState !== WebSocket.OPEN) {
      const token = localStorage.getItem("token");
      const wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/search_engine_with_agent_v1/${token}`;
      const ws = new WebSocket(wsUrl);

      ws.onopen = () => ws.send(JSON.stringify(payload));

      ws.onmessage = (event: MessageEvent) => {
        const data: any = JSON.parse(event.data);

        // Set chat_id if first message
        if (data.chat_id && !chatIdRef.current) {
          chatIdRef.current = data.chat_id;
          window.dispatchEvent(
            new CustomEvent("chatUpdated", {
              detail: {
                id: data.chat_id,
                title: data.title ?? "New Chat",
              },
            })
          );

          router.replace(`/dashboard/history/${data.chat_id}`);
        }

        // Append AI response
        if (data.result && data.result !== "Authenticated") {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now(),
              text: data.result,
              user: false,
              created_at: data.created_at ?? new Date().toISOString(),
            },
          ]);
        }

        setIsLoading(false);
      };

      ws.onerror = () => setIsLoading(false);
      ws.onclose = () => console.log("WebSocket closed");

      setWebSocket(ws);
    } else {
      // WebSocket already open, just send
      websocket.send(JSON.stringify(payload));
    }
  };

  return {
    input,
    setInput,
    messages,
    setMessages,
    websocket,
    setWebSocket,
    sendMessage,
    isLoading,
    setIsLoading,
  };
}

// const sendMessage = (): void => {
//   if (!input.trim()) {
//     toast.error("Message cannot be empty");
//     return;
//   }

//   const userMsg: WSMessage = {
//     id: Date.now(),
//     text: input.trim(),
//     user: true,
//     created_at: new Date().toISOString(),
//   };

//   setMessages((prev) => [...prev, userMsg]);

//   const payload: Record<string, string | number> = {
//     input_query: input.trim(),
//     ...(chatIdRef.current && { id: chatIdRef.current }),
//   };

//   setInput("");
//   setIsLoading(true);

//   if (!websocket || websocket.readyState !== WebSocket.OPEN) {
//     const token = localStorage.getItem("token");
//     const wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/search_engine_with_agent_v1/${token}`;
//     const ws = new WebSocket(wsUrl);

//     ws.onopen = () => ws.send(JSON.stringify(payload));

//     ws.onmessage = (event: MessageEvent) => {
//       const data: any = JSON.parse(event.data);

//       if (data.chat_id && !chatIdRef.current) {
//         chatIdRef.current = data.chat_id;
//         window.dispatchEvent(
//           new CustomEvent("chatUpdated", {
//             detail: {
//               id: data.chat_id,
//               title: data.title ?? "New Chat",
//             },
//           })
//         );

//         router.replace(`/dashboard/history/${data.chat_id}`);
//       }

//       if (data.result && data.result !== "Authenticated") {
//         setMessages((prev) => [
//           ...prev,
//           {
//             id: Date.now(),
//             text: data.result,
//             user: false,
//             created_at: data.created_at ?? new Date().toISOString(),
//           },
//         ]);
//       }

//       setIsLoading(false);
//     };

//     ws.onerror = () => setIsLoading(false);
//     ws.onclose = () => console.log("WebSocket closed");

//     setWebSocket(ws);
//   } else {
//     websocket.send(JSON.stringify(payload));
//   }
// };

// ws.onmessage = (event: MessageEvent) => {
//   const data: any = JSON.parse(event.data);

//   if (data.chat_id) {
//     // Set the chatId if it's a new chat
//     if (!currentChatId) setCurrentChatId(data.chat_id);

//     window.dispatchEvent(
//       new CustomEvent("chatUpdated", {
//         detail: { id: data.chat_id, title: data.title ?? "New Chat" },
//       })
//     );
//   }

//   if (data.result && data.result !== "Authenticated") {
//     setMessages((prev) => [
//       ...prev,
//       {
//         id: Date.now(),
//         text: data.result,
//         user: false,
//         created_at: data.created_at ?? new Date().toISOString(),
//       },
//     ]);
//   }

//   setIsLoading(false);
// };

// const payload: Record<string, string | number> = {
//   input_query: input.trim(),
//   ...(currentChatId && { id: currentChatId }), // ✅ reuse the same chat id
// };
