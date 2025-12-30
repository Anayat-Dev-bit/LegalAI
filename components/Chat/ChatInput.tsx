"use client";

import { ArrowUp as ArrowUpIcon } from "lucide-react";
import { toast } from "sonner";

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;

  // From hook
  messages: any[];
  setMessages: (fn: (prev: any[]) => any[]) => void;

  websocket: WebSocket | null;
  setWebSocket: (ws: WebSocket | null) => void;

  isLoading: boolean;
  setIsLoading: (value: boolean) => void;

  chatData?: { id: number };
}

export default function ChatInput({
  input,
  setInput,
  messages,
  setMessages,
  websocket,
  setWebSocket,
  isLoading,
  setIsLoading,
  chatData,
}: ChatInputProps) {
  const submitFollowUp = () => {
    if (!input.trim()) {
      toast.error("Message cannot be empty", { position: "top-right" });
      return;
    }

    // Add user message instantly
    const userMessage = {
      id: Date.now(),
      text: input,
      user: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const payload = {
      input_query: input.trim(),
      ...(chatData?.id && { id: chatData.id }),
    };

    // If websocket is NOT open → create and send
    if (!websocket || websocket.readyState !== WebSocket.OPEN) {
      const token = localStorage.getItem("token");
      const wsUrl = `${process.env.NEXT_PUBLIC_WS_URL}/ws/search_engine_with_agent_v1/${token}`;

      const ws = new WebSocket(wsUrl);

      ws.onopen = () => ws.send(JSON.stringify(payload));

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.result && data.result !== "Authenticated") {
          setMessages((prev) => [
            ...prev,
            { id: Date.now(), text: data.result, user: false },
          ]);
        }

        setIsLoading(false);
      };

      ws.onerror = () => setIsLoading(false);
      ws.onclose = () => console.log("WS closed");

      setWebSocket(ws);
    } else {
      websocket.send(JSON.stringify(payload));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 py-5 px-8">
      <div className="max-w-[51rem] mx-auto relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              submitFollowUp();
            }
          }}
          placeholder="Ask any legal questions..."
          className="w-full p-4 pr-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
          rows={1}
          style={{ minHeight: "80px", maxHeight: "250px" }}
        />

        <button
          onClick={submitFollowUp}
          disabled={!input.trim() || isLoading}
          className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full ${
            input.trim()
              ? "bg-purple-600 hover:bg-purple-700 text-white"
              : "bg-gray-200 dark:bg-gray-600 text-gray-400 cursor-not-allowed"
          }`}
          style={{ width: "36px", height: "36px" }}
        >
          <ArrowUpIcon size={18} />
        </button>
      </div>
    </div>
  );
}
