"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { useTheme } from "next-themes";

import {
  X,
  Home,
  LogOut,
  Clock,
  Trash2,
  Settings,
  ClipboardList,
  CreditCard,
  User,
  Sun,
  Moon,
  Edit,
  Save,
  X as CloseIcon,
  Search,
  History,
  FileText,
  PanelLeftClose,
  ChevronUp,
  ChevronRight,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";
import { isActive } from "@/lib/utils";
import { useSidebar } from "@/app/(auth)/dashboard/context/SidebarContext";

interface UserCredits {
  credits_given: number;
  credits_used: number;
  credits_remaining: number;
  expiry_date: string;
  subscription_plan: string;
  credits_consumed: boolean;
  credits_expired: boolean;
  search_credits_given: number;
  search_credits_used: number;
  search_credits_remaining: number;
}

interface Chat {
  id: number;
  title: string;
  created_at: string;
  messages: any[];
}

export function Sidebar() {
  const { isOpen, setIsOpen, chats, setChats, updateChatTitle } = useSidebar();
  const [filteredChats, setFilteredChats] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingChatId, setEditingChatId] = useState<number | null>(null);
  const [newChatTitle, setNewChatTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const profileSectionRef = useRef<HTMLDivElement>(null);
  const chatsSectionRef = useRef<HTMLDivElement>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [credits, setCredits] = useState<UserCredits | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  // New: refs per chat item so we can detect clicks outside the currently editing item
  const chatItemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [openMenuChatId, setOpenMenuChatId] = useState<string | null>(null);
  const menuDropdownRef = useRef<HTMLDivElement>(null);

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [modalSearchQuery, setModalSearchQuery] = useState("");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [chatsExpanded, setChatsExpanded] = useState(true);

  // // ----------------------------------
  // // 🔥 CHAT UPDATED (DEDUPLICATION FIX)
  // // ----------------------------------
  useEffect(() => {
    const handleChatUpdated = (e: any) => {
      const { id, title } = e.detail;

      setChats((prev) => {
        const exists = prev.find((chat) => chat.id === id);

        // ✅ If chat already exists → just update title
        if (exists) {
          return prev.map((chat) =>
            chat.id === id ? { ...chat, title: title || chat.title } : chat
          );
        }

        // ✅ If chat does NOT exist → add once
        return [
          {
            id,
            title: title || "New Chat",
            created_at: new Date().toISOString(),
            messages: [],
          },
          ...prev,
        ];
      });
    };

    window.addEventListener("chatUpdated", handleChatUpdated);

    return () => {
      window.removeEventListener("chatUpdated", handleChatUpdated);
    };
  }, [setChats]);

  useEffect(() => {
    if (!modalSearchQuery.trim()) {
      setFilteredChats(chats);
    } else {
      const query = modalSearchQuery.toLowerCase();
      const filtered = chats.filter((chat) => {
        const title = String(chat.title || "").toLowerCase();
        return title.includes(query);
      });
      setFilteredChats(filtered);
    }
  }, [modalSearchQuery, chats]);

  // Filter chats based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredChats(chats);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = chats.filter((chat) => {
        // Convert all values to string for safe searching
        const title = String(chat.title || "").toLowerCase();
        const id = String(chat.id || "").toLowerCase();
        const createdAt = String(chat.created_at || "").toLowerCase();

        return (
          title.includes(query) ||
          id.includes(query) ||
          createdAt.includes(query)
        );
      });
      setFilteredChats(filtered);
    }
  }, [chats, searchQuery]);

  useEffect(() => {
    const fetchCredits = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/client_handler/get_user_credits`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log(res, "fetch credits");
        if (res.data.status === 200) {
          setCredits(res.data.result);
        } else {
          toast.error("Failed to load plan details", { position: "top-right" });
        }
      } catch (error) {
        toast.error("Error fetching plan details", { position: "top-right" });
        console.error("Fetch credits error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCredits();
  }, []);

  const getSubscriptionPlanName = () => {
    if (!credits?.subscription_plan) return "Free Plan";
    return credits.subscription_plan;
  };

  useEffect(() => {
    setUsername(Cookies.get("username") || "User Name");
    setEmail(Cookies.get("email") || "user@example.com");
  }, []);

  // Close menu when clicking outside (profile menu)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        profileSectionRef.current &&
        !profileSectionRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  // MOBILE RESPONSIVENESS
  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth <= 768) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (
        profileSectionRef.current?.contains(target) ||
        menuRef.current?.contains(target) ||
        chatsSectionRef.current?.contains(target) ||
        target.closest("input") ||
        target.closest("button") ||
        target.closest("a")
      ) {
        return;
      }

      if (window.innerWidth <= 768 && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const getUserInitials = () => {
    if (!username) return "U";
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600)
      return `${Math.floor(diffInSeconds / 60)} min ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800)
      return `${Math.floor(diffInSeconds / 86400)} days ago`;

    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  // ------------------------------
  // Chat Fetch & Event Handlers
  // ------------------------------

  // const fetchChats = async () => {
  //   try {
  //     setLoading(true);
  //     const token = localStorage.getItem("token");
  //     console.log(token, "history");

  //     const res = await axios.get(
  //       `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`,
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );
  //     console.log(res, "history");
  //     const data = res.data;

  //     if (res.status === 200 && data.result) {
  //       // setChats(data.result);
  //       console.log(
  //         "Chats from API:",
  //         data.result.map((c: any) => c.id)
  //       );

  //       const uniqueChatsMap = new Map<number, Chat>();

  //       data.result.forEach((row: any) => {
  //         const chatId = row.chat_id ?? row.id; // fallback safety

  //         if (!chatId) return;

  //         if (!uniqueChatsMap.has(chatId)) {
  //           uniqueChatsMap.set(chatId, {
  //             id: chatId, // ✅ REAL CHAT ID
  //             title: row.title ?? "New Chat",
  //             created_at: row.created_at,
  //             messages: [], // sidebar doesn't need messages
  //           });
  //         }
  //       });

  //       setChats(Array.from(uniqueChatsMap.values()));

  //       const uniqueChats = Array.from(uniqueChatsMap.values());

  //       setChats(uniqueChats);
  //       console.log(
  //         "API chats ids:",
  //         data.result.map((c: any) => c.id)
  //       );

  //       console.table(
  //         data.result.map((r: any) => ({
  //           chat_id: r.chat_id,
  //           message_id: r.message_id,
  //           id: r.id,
  //         }))
  //       );
  //     } else {
  //       // toast.error(data.message || "Failed to load chat history.");
  //     }
  //   } catch (error: any) {
  //     if (error.response && error.response.status === 401) {
  //       localStorage.removeItem("token");
  //       Cookies.remove("token", { path: "/" });

  //       router.push("/login");
  //     } else {
  //       console.error("An error occurred while fetching chats:", error);
  //       // Optionally show a toast or log error
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // const fetchChats = async () => {
  //   try {
  //     setLoading(true);
  //     const token = localStorage.getItem("token");

  //     const res = await axios.get(
  //       `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`,
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     const data = res.data;

  //     if (res.status === 200 && data.result) {
  //       const uniqueChatsMap = new Map<number, Chat>();

  //       data.result.forEach((row: any) => {
  //         const chatId = row.chat_id ?? row.id; // fallback safety

  //         if (!chatId) return;

  //         if (!uniqueChatsMap.has(chatId)) {
  //           uniqueChatsMap.set(chatId, {
  //             id: chatId,
  //             title: row.title ?? "New Chat",
  //             created_at: row.created_at,
  //             messages: [], // sidebar doesn't need messages
  //           });
  //         }
  //       });

  //       const uniqueChats = Array.from(uniqueChatsMap.values());
  //       setChats(uniqueChats);

  //       // ✅ Log chat id & title for debugging
  //       console.log("Fetched Chats:");
  //       uniqueChats.forEach((chat) => {
  //         console.log(`Chat ID: ${chat.id}, Title: ${chat.title}`);
  //       });
  //     }
  //   } catch (error: any) {
  //     console.error("Error fetching chats:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchChats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = res.data;

      if (res.status === 200 && data.result) {
        // 🔹 Group messages by chat_id
        const chatMap = new Map<number, Chat>();

        data.result.forEach((row: any) => {
          const chatId = row.chat_id ?? row.id;
          if (!chatId) return;

          if (!chatMap.has(chatId)) {
            chatMap.set(chatId, {
              id: chatId,
              title: row.title ?? "New Chat",
              created_at: row.created_at,
              messages: [],
            });
          }

          // Add message to the chat
          chatMap.get(chatId)?.messages.push({
            id: row.id,
            text: row.title ?? row.text ?? "New Message",
            created_at: row.created_at,
          });
        });

        const groupedChats = Array.from(chatMap.values());

        setChats(groupedChats);

        console.log("Grouped Chats:");
        groupedChats.forEach((chat) => {
          console.log(
            `Chat ID: ${chat.id}, Title: ${chat.title}, Messages: ${chat.messages.length}`
          );
        });
      }
    } catch (error: any) {
      console.error("Error fetching chats:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteChat = async (chatId: number) => {
    const token = localStorage.getItem("token");

    // 🔹 1. Backup chat
    const deletedChat = chats.find((chat) => chat.id === chatId);

    // 🔹 2. UI se turant remove
    setChats((prev) => prev.filter((chat) => chat.id !== chatId));
    window.dispatchEvent(
      new CustomEvent("chatDeleted", { detail: { id: chatId } })
    );

    // 🔹 3. Instant feedback
    toast.success("Chat deleted", { position: "top-right" });

    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/delete_chat/${chatId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      //  4. Rollback on failure
      if (deletedChat) {
        setChats((prev) => [deletedChat, ...prev]);
      }

      toast.error("Delete failed. Restored chat.", {
        position: "top-right",
      });
    }
  };

  const startEditing = (
    chatId: number,
    currentTitle: string,
    e?: React.MouseEvent
  ) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setEditingChatId(chatId);
    setNewChatTitle(currentTitle || "New Chat");
  };

  const cancelEditing = (e?: React.MouseEvent, closeMenu = true) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setEditingChatId(null);
    setNewChatTitle("");
    if (closeMenu) setOpenMenuChatId(null);
  };

  const saveChatTitle = async (chatId: number, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }

    const trimmedTitle = newChatTitle.trim();

    if (!trimmedTitle) {
      toast.error("Chat title cannot be empty", { position: "top-right" });
      return;
    }

    const token = localStorage.getItem("token");

    // 🔹 1. Backup old title
    const previousChat = chats.find((chat) => chat.id === chatId);
    const previousTitle = previousChat?.title;

    // 🔹 2. UI FIRST: update instantly
    updateChatTitle(chatId, trimmedTitle);

    // 🔹 3. Close edit mode immediately
    setEditingChatId(null);
    setNewChatTitle("");
    setOpenMenuChatId(null);

    toast.success("Chat title updated", { position: "top-right" });

    try {
      // 🔹 4. Backend call in background
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/edit_agent_chat/${chatId}`,
        { title: trimmedTitle },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      // 5. Rollback on failure
      if (previousTitle) {
        updateChatTitle(chatId, previousTitle);
      }

      toast.error("Update failed. Title restored.", {
        position: "top-right",
      });
    }
  };

  const handleSignOut = async () => {
    try {
      const token = localStorage.getItem("token");
      Cookies.remove("token", { path: "/" });

      console.log(token);
      if (!token) {
        toast.error("No active session found", { position: "top-right" });
        return;
      }
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/api/sign_out`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res);

      if (res.status === 200) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      } else {
        toast.error("Failed to sign out. Please try again.", {
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error("An error occurred during sign out", {
        position: "top-right",
      });
      console.error("Sign out error:", error);
    }
  };

  useEffect(() => {
    // Fetch once on initial load
    fetchChats();
    const handleChatChange = () => {
      fetchChats(); // refetch chats only on create/delete/edit
    };

    // window.addEventListener("chatDeleted", handleChatChange);
    window.addEventListener("chatCreated", handleChatChange);
    window.addEventListener("chatEdited", handleChatChange);

    return () => {
      // window.removeEventListener("chatDeleted", handleChatChange);
      window.removeEventListener("chatCreated", handleChatChange);
      window.removeEventListener("chatEdited", handleChatChange);
    };
  }, []);

  const clearSearch = () => {
    setSearchQuery("");
  };

  const toggleProfileMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  };

  const handleChatClick = (e: React.MouseEvent) => {
    if (window.innerWidth <= 768) {
      setTimeout(() => {
        setIsOpen(false);
      }, 100);
    }
  };

  // CLOSE ACTION MENU WHEN CLICK OUTSIDE
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (editingChatId) {
        const editingEl = chatItemRefs.current[editingChatId];
        const clickedNode = e.target as Node;

        const clickedInsideEditingItem =
          editingEl && editingEl.contains(clickedNode);
        const clickedInsideMenu =
          menuDropdownRef.current &&
          menuDropdownRef.current.contains(clickedNode);

        if (!clickedInsideEditingItem && !clickedInsideMenu) {
          cancelEditing(undefined, true);
        }
      }

      if (
        menuDropdownRef.current &&
        !menuDropdownRef.current.contains(e.target as Node)
      ) {
        const clickedNode = e.target as Node;
        const openMenuEl = openMenuChatId
          ? chatItemRefs.current[openMenuChatId]
          : null;
        const clickedInsideOpenMenuItem =
          openMenuEl && openMenuEl.contains(clickedNode);
        if (!clickedInsideOpenMenuItem) {
          setOpenMenuChatId(null);
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [editingChatId, openMenuChatId]);

  useEffect(() => {
    const ids = filteredChats.map((c) => c.id);
    console.log("CHAT IDS:", ids);

    const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);

    console.log("DUPLICATE IDS:", duplicates);
  }, [filteredChats]);

  return (
    <>
      {/* Collapsed Sidebar */}
      {!isOpen && (
        <div className="fixed inset-y-0 left-0 w-16 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col py-4 z-40">
          {/* Logo */}
          <button
            onClick={() => setIsOpen(true)}
            className="flex justify-center mb-7"
          >
            <Image
              src="/images/legal-icon.png"
              width={28}
              height={28}
              alt="logo"
              className="opacity-90 hover:opacity-100 transition"
            />
          </button>

          {/* Navigation Icons */}
          <div className="flex flex-col items-center space-y-9">
            <Link href="/dashboard" title="Dashboard">
              <Home
                className={`w-6 h-6 cursor-pointer ${
                  pathname === "/dashboard"
                    ? "text-purple-500"
                    : "text-gray-400 hover:text-purple-500"
                }`}
              />
            </Link>

            <Link href="/dashboard/contracts" title="My Contracts">
              <FileText
                className={`w-6 h-6 cursor-pointer ${
                  pathname === "/dashboard/contracts"
                    ? "text-purple-500"
                    : "text-gray-400 hover:text-purple-500"
                }`}
              />
            </Link>

            <button onClick={() => setIsOpen(true)} title="Your Chats">
              <History className="w-6 h-6 text-gray-400 hover:text-purple-500" />
            </button>
          </div>

          {/* Profile Icon */}
          <div className="flex justify-center mt-auto mb-2">
            <div
              onClick={toggleProfileMenu}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center cursor-pointer"
            >
              {getUserInitials()}
            </div>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-y-0 left-0 w-72 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-40 border-r bg-white text-black dark:bg-gray-900 dark:text-white border-gray-200 dark:border-gray-800 flex flex-col`}
      >
        <div className="flex justify-between items-center p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center">
            <div className="bg-gray-200 p-2 rounded-lg">
              <Image
                src="/images/legal-icon.png"
                height={30}
                width={30}
                alt="legal logo"
              />
            </div>
            <div className="text-xl font-bold ml-3 bg-gradient-to-r from-purple-600 to-purple-300 bg-clip-text text-transparent">
              LegalAI
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <PanelLeftClose size={20} />
          </button>
        </div>

        <nav className="mt-4 px-2 space-y-1">
          <Link
            href="/dashboard"
            className={`flex items-center px-3 py-2.5 rounded-lg transition-colors group
    ${isActive("/dashboard", pathname)}
  `}
          >
            <Home
              className={`w-5 h-5 mr-3 ${
                pathname === "/dashboard"
                  ? "text-purple-600"
                  : "text-gray-500 dark:text-gray-400 group-hover:text-purple-600"
              }`}
            />

            <span>Dashboard</span>
          </Link>

          <Link
            href="/dashboard/contracts"
            className={`flex items-center px-3 py-2.5 rounded-lg transition-colors group
    ${isActive("/dashboard/contracts", pathname)}
  `}
          >
            <FileText
              className={`w-5 h-5 mr-3 ${
                pathname === "/dashboard/contracts"
                  ? "text-purple-600"
                  : "text-gray-500 dark:text-gray-400 group-hover:text-purple-600"
              }`}
            />

            <span>My Contracts</span>
          </Link>
        </nav>

        {/* Search Bar */}

        <div className="flex items-center justify-between text-gray-500 dark:text-gray-400 mb-3 mt-4 px-2">
          {/* Left Section — Your Chats + Chevron */}
          <div className="flex items-center ml-3 gap-2">
            <History className="w-5 h-5" />

            {/* Title */}
            <h3 className="font-medium text-sm tracking-wider">Your Chats</h3>

            {/* Expand/Collapse Icon */}
            <button
              onClick={() => setChatsExpanded(!chatsExpanded)}
              className="p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              title={chatsExpanded ? "Collapse" : "Expand"}
            >
              {chatsExpanded ? (
                <ChevronUp
                  size={16}
                  className="text-gray-500 dark:text-gray-300"
                />
              ) : (
                <ChevronRight
                  size={16}
                  className="text-gray-500 dark:text-gray-300"
                />
              )}
            </button>
          </div>

          {/* Right Section — Search */}
          <div className="flex items-center mr-4">
            <button
              onClick={() => setShowSearchModal(true)}
              className="p-1 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              <Search size={18} className="text-gray-500 dark:text-gray-300" />
            </button>
          </div>
        </div>

        <div
          ref={chatsSectionRef}
          className="mt-4 px-4 flex-1 flex flex-col min-h-0"
        >
          {chatsExpanded && filteredChats.length > 0 ? (
            <div className="chat-scroll space-y-2 flex-1 overflow-y-auto pr-1">
              {filteredChats
                .slice()
                .sort(
                  (a, b) =>
                    new Date(b.created_at).getTime() -
                    new Date(a.created_at).getTime()
                )
                .map((chat) => (
                  <div
                    key={chat.id}
                    ref={(el) => {
                      chatItemRefs.current[chat.id] = el;
                    }}
                    className={`group p-2 rounded-lg transition-colors ${
                      pathname === `/dashboard/history/${chat.id}`
                        ? "bg-gray-100 dark:bg-gray-700/80"
                        : "hover:bg-gray-100 dark:hover:bg-gray-700/80"
                    }`}
                  >
                    <div className="flex items-start relative w-full">
                      {/* CHAT LINK */}
                      <Link
                        href={`/dashboard/history/${chat.id}`}
                        passHref
                        className="flex-1 min-w-0"
                        onClick={handleChatClick}
                      >
                        <div className="flex items-start">
                          <div className="flex-1 min-w-0">
                            {editingChatId === chat.id ? (
                              <input
                                type="text"
                                value={newChatTitle}
                                onChange={(e) =>
                                  setNewChatTitle(e.target.value)
                                }
                                className="w-full rounded px-2 py-1 text-sm text-black dark:text-white bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                autoFocus
                                onClick={(e) => e.stopPropagation()}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") saveChatTitle(chat.id);
                                  if (e.key === "Escape") cancelEditing();
                                }}
                              />
                            ) : (
                              <p className="text-sm font-medium">
                                {chat.title.length > 20
                                  ? chat.title.slice(0, 20) + "..."
                                  : chat.title}
                              </p>
                            )}
                            <span className="text-xs">
                              {formatTimeAgo(chat.created_at)}
                            </span>
                          </div>
                        </div>
                      </Link>

                      {/* (...) BUTTON */}
                      <button
                        className="opacity-0 group-hover:opacity-100 ml-auto text-gray-800 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setOpenMenuChatId(
                            openMenuChatId === chat.id ? null : chat.id
                          );
                        }}
                      >
                        ⋯
                      </button>

                      {/* DROPDOWN MENU */}
                      {openMenuChatId === chat.id && (
                        <div
                          ref={menuDropdownRef}
                          className="absolute right-0 top-9 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg w-32 py-1 z-50 animate-fadeIn"
                        >
                          {/* EDIT or SAVE */}
                          {editingChatId === chat.id ? (
                            <button
                              onClick={(e) => saveChatTitle(chat.id, e)}
                              className="flex items-center gap-2 w-full px-3 py-2 text-green-600 dark:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-green-700 dark:hover:text-green-300"
                            >
                              <Save className="w-4 h-4" /> Save
                            </button>
                          ) : (
                            <button
                              onClick={(e) => {
                                startEditing(chat.id, chat.title, e);
                              }}
                              className="flex items-center gap-2 w-full px-3 py-2 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                            >
                              <Edit className="w-4 h-4" /> Edit
                            </button>
                          )}

                          {/* DELETE */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              setConfirmDeleteId(chat.id);
                              setShowDeletePopup(true);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-red-600 dark:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-700 dark:hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          ) : !chatsExpanded ? (
            <div className="text-center text-gray-400 dark:text-gray-500 text-xs mt-4">
              (Chats collapsed)
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 text-center">
              {/* Icon Wrapper */}
              <div className="bg-gray-200 dark:bg-gray-800/50 p-4 rounded-full mb-3">
                {searchQuery ? (
                  <Search className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                ) : (
                  <Clock className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                )}
              </div>

              {/* Main Text */}
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {searchQuery
                  ? "No matching chats found"
                  : "No chat history yet"}
              </p>

              {/* Sub Text */}
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {searchQuery
                  ? "Try a different search term"
                  : "Your conversations will appear here"}
              </p>

              {/* Clear Search */}
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="mt-2 text-xs font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition-colors"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>

        {/* User Profile Section - Inside Sidebar */}
        <div
          ref={profileSectionRef}
          className="p-3 border-t border-gray-300 dark:border-gray-800 relative"
        >
          <div
            onClick={toggleProfileMenu}
            className="flex items-center px-3 py-2 rounded-lg hover:bg-[#f5f5f5] dark:hover:bg-gray-800 transition-colors group cursor-pointer bg-white dark:bg-transparent"
            title={email || ""}
          >
            <div className="flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-medium w-8 h-8 mr-3 text-sm">
              {getUserInitials()}
            </div>
            <div className="flex flex-col flex-1">
              <span className="text-sm font-medium text-black dark:text-white">
                {username}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {getSubscriptionPlanName()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* User Info Section */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="absolute bottom-16 left-10 w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-bottom-2 z-50"
        >
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {username}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {email}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              setMenuOpen(false);
            }}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-400" />
            ) : (
              <Moon className="w-4 h-4 text-blue-500" />
            )}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          <Link
            href="/dashboard/setting"
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            <Settings className="w-4 h-4" />
            Settings
          </Link>
          <Link
            href="/dashboard/plandetail"
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Plan Detail</span>
          </Link>

          <Link
            href="/dashboard/pricing"
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            <CreditCard className="w-4 h-4" />
            Pricing
          </Link>

          <button
            onClick={() => {
              setShowLogoutPopup(true); // OPEN CONFIRMATION MODAL
              setMenuOpen(false);
            }}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}

      {/* DELETE CONFIRMATION POPUP */}
      {showDeletePopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white dark:bg-gray-800 px-6 py-5 rounded-xl shadow-xl w-80">
            <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
              Delete Chat?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-5">
              Are you sure you want to delete this chat? This action cannot be
              undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowDeletePopup(false);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (confirmDeleteId) {
                    deleteChat(confirmDeleteId);
                  }
                  setShowDeletePopup(false);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showSearchModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-xl w-[30rem] p-5 shadow-xl">
            <div className="relative mb-3">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 text-center w-full">
                Search Chats
              </h2>
              <button
                onClick={() => {
                  setShowSearchModal(false);
                  setModalSearchQuery("");
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search your chats..."
                value={modalSearchQuery}
                onChange={(e) => setModalSearchQuery(e.target.value)}
                className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg pl-10 py-2 text-sm text-black dark:text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            {/* Results */}
            <div className="search-scroll max-h-64 overflow-y-auto space-y-2 pr-1">
              {filteredChats.length > 0 ? (
                filteredChats.map((chat) => (
                  <Link
                    key={chat.id}
                    href={`/dashboard/history/${chat.id}`}
                    onClick={() => setShowSearchModal(false)}
                    className="block p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
                  >
                    <div className="text-sm font-medium">{chat.title}</div>
                    <div className="text-xs text-gray-500">
                      {formatTimeAgo(chat.created_at)}
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                  No chats found
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {showLogoutPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
          <div className="bg-white dark:bg-gray-800 px-6 py-5 rounded-xl shadow-xl w-80">
            <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
              Logout?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-5">
              Are you sure you want to logout from your account?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowLogoutPopup(false)}
                className="px-4 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setShowLogoutPopup(false);
                  handleSignOut(); // CALL LOGOUT FUNCTION
                }}
                className="px-4 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        /* For Webkit browsers (Chrome, Safari) */
        ::-webkit-scrollbar {
          width: 6px;
          background-color: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background-color: #4b5563; /* gray-600 */
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: #6b7280; /* gray-500 */
        }
        /* For Firefox */
        * {
          scrollbar-width: thin;
          scrollbar-color: #4b5563 transparent; /* thumb and track */
        }

        .animate-fadeIn {
          animation: fadeIn 0.12s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
