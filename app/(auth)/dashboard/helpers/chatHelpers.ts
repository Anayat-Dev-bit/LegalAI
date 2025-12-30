// helpers/chatHelpers.ts

import { toast } from "sonner";

// 1. Format date
export const formatDateTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// 2. Copy to clipboard
// export const copyToClipboard = async (
//   text: string,
//   messageId: number | string,
//   setCopiedMessageId: (id: number | string | null) => void
// ) => {
//   try {
//     await navigator.clipboard.writeText(text);
//     setCopiedMessageId(messageId);

//     toast.success("Copied to clipboard!", { position: "top-right" });

//     setTimeout(() => setCopiedMessageId(null), 2000);
//   } catch (error) {
//     console.error("Failed to copy:", error);
//     toast.error("Failed to copy to clipboard", { position: "top-right" });
//   }
// };
export const copyToClipboard = async (
  text: string,
  messageId: number | string,
  setCopiedMessageId: (id: number | string | null) => void
) => {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text); // modern API
    } else {
      // fallback for unsupported environments
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed"; // prevent scrolling
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedMessageId(messageId);
    toast.success("Copied to clipboard!", { position: "top-right" });

    setTimeout(() => setCopiedMessageId(null), 2000);
  } catch (error) {
    console.error("Failed to copy:", error);
    toast.error("Failed to copy to clipboard", { position: "top-right" });
  }
};

// 3. Fetch chat details
export const fetchChatDetails = async ({
  params,
  router,
  setChatData,
  setLoadingChat,
}: {
  params: any;
  router: any;
  setChatData: (data: any) => void;
  setLoadingChat: (val: boolean) => void;
}) => {
  setLoadingChat(true);

  try {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in to view this chat", { position: "top-right" });
      router.push("/");
      return;
    }

    const url = `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chat_by_id/${params.id}`;
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();

    if (response.ok && data.result) {
      setChatData(data.result);
    } else {
      toast.error(data.message || "Failed to load chat", {
        position: "top-right",
      });
    }
  } catch (error) {
    console.error("API error:", error);
    toast.error("Failed to load chat", { position: "top-right" });
  } finally {
    setLoadingChat(false);
  }
};
