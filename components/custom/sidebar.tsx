// "use client";

// import { useState, useEffect, useRef } from 'react';
// import Link from "next/link";
// import Image from "next/image";
// import imageUrl from "../../public/images/legal-icon .png";
// import { toast } from "sonner";
// import { useTheme } from 'next-themes';
// import {
//   X,
//   Home,
//   DollarSign,
//   LogOut,
//   Clock,
//   Menu,
//   Sparkles,
//   Trash2,
//   Settings,
//   ClipboardList,
//   CreditCard,
//   User,
//   Sun,
//   Moon,
//   Edit,
//   Save,
//   X as CloseIcon,
//   Search,FileText
// } from "lucide-react";
// import { useRouter, usePathname } from 'next/navigation';

// import axios from "axios";
// import Cookies from "js-cookie";

// interface UserCredits {
//   credits_given: number;
//   credits_used: number;
//   credits_remaining: number;
//   expiry_date: string;
//   subscription_plan: string;
//   credits_consumed: boolean;
//   credits_expired: boolean;
//   search_credits_given: number;
//   search_credits_used: number;
//   search_credits_remaining: number;
// }

// export function Sidebar({
//   isSidebarOpen,
// }: {
//   isSidebarOpen: (open: boolean) => void;
// }) {
//   const [isOpen, setIsOpen] = useState(true);
//   const [chats, setChats] = useState<any[]>([]);
//   const [filteredChats, setFilteredChats] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [editingChatId, setEditingChatId] = useState<string | null>(null);
//   const [newChatTitle, setNewChatTitle] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const router = useRouter();
//   const pathname = usePathname();
//   const { theme, setTheme } = useTheme();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const menuRef = useRef<HTMLDivElement>(null);
//   const [username, setUsername] = useState<string | null>(null);
//   const [email, setEmail] = useState<string | null>(null);
//   const [credits, setCredits] = useState<UserCredits | null>(null);

//   // Filter chats based on search query
//   useEffect(() => {
//     if (!searchQuery.trim()) {
//       setFilteredChats(chats);
//     } else {
//       const query = searchQuery.toLowerCase();
//      const filtered = chats.filter(chat => {
//   // Convert all values to string for safe searching
//   const title = String(chat.title || '').toLowerCase();
//   const id = String(chat.id || '').toLowerCase();
//   const createdAt = String(chat.created_at || '').toLowerCase();

//   return (
//     title.includes(query) ||
//     id.includes(query) ||
//     createdAt.includes(query)
//   );
// });
//       setFilteredChats(filtered);
//     }
//   }, [chats, searchQuery]);

//   useEffect(() => {
//     const fetchCredits = async () => {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         setLoading(false);
//         return;
//       }

//       try {
//         const res = await axios.get(
//           `${process.env.NEXT_PUBLIC_API_URL}/client_handler/get_user_credits`,
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
//         console.log(res,"fetch credits")
//         if (res.data.status === 200) {
//           setCredits(res.data.result);
//         } else {
//           toast.error("Failed to load plan details");
//         }
//       } catch (error) {
//         toast.error("Error fetching plan details");
//         console.error("Fetch credits error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCredits();
//   }, []);

//   const getSubscriptionPlanName = () => {
//     if (!credits?.subscription_plan) return "Free Plan";
//     return credits.subscription_plan;
//   };

//   useEffect(() => {
//     setUsername(Cookies.get("username") || "User Name");
//     setEmail(Cookies.get("email") || "user@example.com");
//   }, []);

//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
//         setMenuOpen(false);
//       }
//     }
//     if (menuOpen) {
//       document.addEventListener('mousedown', handleClickOutside);
//     }
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [menuOpen]);

//   useEffect(() => {
//     const checkScreenSize = () => {
//       if (window.innerWidth <= 768) {
//         setIsOpen(false);
//       } else {
//         setIsOpen(true);
//       }
//     };

//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);

//     return () => {
//       window.removeEventListener("resize", checkScreenSize);
//     };
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (window.innerWidth <= 768 && isOpen) {
//         setIsOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [isOpen]);

//   const getUserInitials = () => {
//     if (!username) return "U";
//     return username
//       .split(" ")
//       .map((n) => n[0])
//       .join("")
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   const formatTimeAgo = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

//     if (diffInSeconds < 60) return "Just now";
//     if (diffInSeconds < 3600)
//       return `${Math.floor(diffInSeconds / 60)} min ago`;
//     if (diffInSeconds < 86400)
//       return `${Math.floor(diffInSeconds / 3600)} hours ago`;
//     if (diffInSeconds < 604800)
//       return `${Math.floor(diffInSeconds / 86400)} days ago`;

//     return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
//   };

//   const fetchChats = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem("token");
//       console.log(token, "history");

//       const res = await axios.get(
//         `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//       console.log(res, "history");
//       const data = res.data;
//       if (res.status === 200 && data.result) {
//         setChats(data.result);
//       } else {
//         // toast.error(data.message || "Failed to load chat history.");
//       }
//     } catch (error: any) {
//       if (error.response && error.response.status === 401) {
//         localStorage.removeItem("token");
//         Cookies.remove("token", { path: "/" });

//         router.push("/login");
//       } else {
//         console.error("An error occurred while fetching chats:", error);
//         // Optionally show a toast or log error
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteChat = async (chatId: string) => {
//     try {
//       const token = localStorage.getItem("token");
//       // if (!token) {
//       //   toast.error("Authentication token not found. Please log in.");
//       //   return;
//       // }

//       const res = await axios.delete(
//         `${process.env.NEXT_PUBLIC_API_URL}/legal/delete_chat/${chatId}`,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (res.status === 200) {
//         toast.success("Chat deleted successfully");
//         setChats(chats.filter((chat) => chat.id !== chatId));
//       } else {
//         toast.error(res.data.message || "Failed to delete chat.");
//       }
//     } catch (error) {
//       toast.error("Failed to delete chat. Check your connection.");
//     }
//   };

//   const startEditing = (chatId: string, currentTitle: string) => {
//     setEditingChatId(chatId);
//     setNewChatTitle(currentTitle || "New Chat");
//   };

//   const cancelEditing = () => {
//     setEditingChatId(null);
//     setNewChatTitle("");
//   };

//   const saveChatTitle = async (chatId: string) => {
//     if (!newChatTitle.trim()) {
//       toast.error("Chat title cannot be empty");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");

//       const res = await axios.put(
//         `${process.env.NEXT_PUBLIC_API_URL}/legal/edit_agent_chat/${chatId}`,
//         {
//           title: newChatTitle.trim()
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (res.status === 200) {
//         toast.success("Chat title updated successfully");
//         setChats(chats.map(chat =>
//           chat.id === chatId ? { ...chat, title: newChatTitle.trim() } : chat
//         ));
//         setEditingChatId(null);
//         setNewChatTitle("");
//       } else {
//         toast.error(res.data.message || "Failed to update chat title.");
//       }
//     } catch (error: any) {
//       console.error("Edit chat error:", error);
//       if (error.response && error.response.status === 401) {
//         localStorage.removeItem("token");
//         Cookies.remove("token", { path: "/" });
//         router.push("/login");
//       } else {
//         toast.error("Failed to update chat title. Check your connection.");
//       }
//     }
//   };

//   const handleSignOut = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       Cookies.remove("token", { path: "/" });

//       console.log(token);
//       if (!token) {
//         toast.error("No active session found");
//         return;
//       }

//       const res = await axios.post(
//         `${process.env.NEXT_PUBLIC_API_URL}/auth/api/sign_out`,
//         {},
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );console.log(res)

//       if (res.status === 200) {
//         localStorage.removeItem("token");
//         window.location.href = "/login";
//       } else {
//         toast.error("Failed to sign out. Please try again.");
//       }
//     } catch (error) {
//       toast.error("An error occurred during sign out");
//       console.error("Sign out error:", error);
//     }
//   };

//   const handleSidebarUpdate = () => {
//     fetchChats();
//   };

//   useEffect(() => {
//     const handleChatUpdated = () => {
//       fetchChats();
//     };

//     window.addEventListener("chatUpdated", handleChatUpdated);

//     return () => {
//       window.removeEventListener("chatUpdated", handleChatUpdated);
//     };
//   }, []);

//   useEffect(() => {
//     fetchChats();
//   }, []);

//   const clearSearch = () => {
//     setSearchQuery("");
//   };

//   return (
//     <>
//       {!isOpen && (
//         <button
//           onClick={() => setIsOpen(true)}
//           className="fixed top-4 left-4 z-50 bg-[#6f00ff] text-white p-2 rounded-full shadow-lg hover:bg-[#5a00cc] transition-all"
//         >
//           <Menu className="w-5 h-5" />
//         </button>
//       )}

//       <div
//         className={`fixed inset-y-0 left-0 bg-gray-900 text-white w-72 transform ${
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         } transition-transform duration-300 ease-in-out z-50 border-r border-gray-800 flex flex-col`}
//       >
//         {/* Header */}
//         <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-gray-900">
//           <div className="flex items-center">
//             <div className="bg-[#D3D3D3] p-2 rounded-lg">
//               <Image src={imageUrl} height={30} width={30} alt="legal logo" />
//             </div>
//             <div className="text-xl font-bold ml-3 bg-gradient-to-r from-[#6f00ff] to-purple-300 bg-clip-text text-transparent">
//               LegalAI
//             </div>
//           </div>
//           <button
//             onClick={() => setIsOpen(false)}
//             className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-800"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="mt-4 px-2 space-y-1">
//           <Link
//             href="/dashboard"
//             className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
//           >
//             <Home className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
//             <span>Dashboard</span>
//           </Link>
//            <Link
//             href="/dashboard/contracts"
//             className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
//           >
//             <FileText className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
//             <span>My Contracts</span>
//           </Link>

//         </nav>

//         {/* Search Bar */}
//         <div className="mt-6 px-4">
//           <div className="relative">
//             <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search chats..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-10 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#6f00ff] focus:ring-1 focus:ring-[#6f00ff] transition-colors"
//             />
//             {searchQuery && (
//               <button
//                 onClick={clearSearch}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
//               >
//                 <X className="w-4 h-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Recent Chats Section */}
//         <div className="mt-4 px-4 flex-1 overflow-hidden flex flex-col">
//           <div className="flex items-center text-gray-400 mb-3">
//             <Clock className="w-5 h-5 mr-2" />
//             <h3 className="font-medium text-sm tracking-wider">
//               Chat History
//               {searchQuery && (
//                 <span className="text-xs text-gray-500 ml-1">
//                   ({filteredChats.length} found)
//                 </span>
//               )}
//             </h3>
//           </div>

//           {filteredChats.length > 0 ? (
//             <div className="space-y-2 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-500">
//               {filteredChats
//                 .slice()
//                 .sort(
//                   (a, b) =>
//                     new Date(b.created_at).getTime() -
//                     new Date(a.created_at).getTime()
//                 )
//                 .map((chat) => (
//                   <div
//                     key={chat.id}
//                     className="group p-3 bg-gray-800/80 rounded-lg hover:bg-gray-700/80 transition-colors border border-gray-700 hover:border-gray-600"
//                   >
//                     <div className="flex items-start">
//                       <Link
//                         href={`/dashboard/history/${chat.id}`}
//                         passHref
//                         className="flex-1 min-w-0"
//                       >
//                         <div className="flex items-start">
//                           <div className="bg-[#6f00ff]/20 p-1.5 rounded-lg mr-3 group-hover:bg-[#6f00ff]/30 transition-colors">
//                             <Sparkles className="w-4 h-4 text-[#6f00ff]" />
//                           </div>
//                           <div className="flex-1 min-w-0">
//                             {editingChatId === chat.id ? (
//                               <input
//                                 type="text"
//                                 value={newChatTitle}
//                                 onChange={(e) => setNewChatTitle(e.target.value)}
//                                 className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-[#6f00ff]"
//                                 onKeyDown={(e) => {
//                                   if (e.key === 'Enter') {
//                                     saveChatTitle(chat.id);
//                                   } else if (e.key === 'Escape') {
//                                     cancelEditing();
//                                   }
//                                 }}
//                                 autoFocus
//                               />
//                             ) : (
//                               <p className="text-sm font-medium text-gray-100 truncate">
//                                 {chat.title || "New Chat"}
//                               </p>
//                             )}
//                             <div className="flex justify-between items-center mt-1">
//                               <span className="text-xs text-gray-400">
//                                 {formatTimeAgo(chat.created_at)}
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       </Link>
//                       <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                         {editingChatId === chat.id ? (
//                           <>
//                             <button
//                               onClick={() => saveChatTitle(chat.id)}
//                               className="text-gray-400 hover:text-green-500 p-1"
//                               title="Save"
//                             >
//                               <Save className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={cancelEditing}
//                               className="text-gray-400 hover:text-red-500 p-1"
//                               title="Cancel"
//                             >
//                               <CloseIcon className="w-4 h-4" />
//                             </button>
//                           </>
//                         ) : (
//                           <>
//                             <button
//                               onClick={() => startEditing(chat.id, chat.title)}
//                               className="text-gray-400 hover:text-blue-500 p-1"
//                               title="Edit"
//                             >
//                               <Edit className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => deleteChat(chat.id)}
//                               className="text-gray-400 hover:text-red-500 p-1"
//                               title="Delete"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//             </div>
//           ) : (
//             <div className="flex flex-col items-center justify-center flex-1 text-center">
//               <div className="bg-gray-800/50 p-4 rounded-full mb-3">
//                 {searchQuery ? (
//                   <Search className="w-6 h-6 text-gray-500" />
//                 ) : (
//                   <Clock className="w-6 h-6 text-gray-500" />
//                 )}
//               </div>
//               <p className="text-sm text-gray-300">
//                 {searchQuery ? "No matching chats found" : "No chat history yet"}
//               </p>
//               <p className="text-xs text-gray-500 mt-1">
//                 {searchQuery ? "Try a different search term" : "Your conversations will appear here"}
//               </p>
//               {searchQuery && (
//                 <button
//                   onClick={clearSearch}
//                   className="mt-2 text-xs text-[#6f00ff] hover:text-[#5a00cc] transition-colors"
//                 >
//                   Clear search
//                 </button>
//               )}
//             </div>
//           )}
//         </div>

//         {/* User Profile Section */}
//         {true && (
//           <div
//             ref={menuRef}
//             className={`${
//               !isOpen ? 'absolute bottom-0 left-0 right-0' : 'relative'
//             } p-3 border-t border-gray-300 dark:border-gray-700`}
//           >
//             {/* Trigger Row */}
//             <div
//               onClick={() => setMenuOpen((prev) => !prev)}
//               className={`flex items-center rounded-lg dark:hover:bg-gray-800 transition-colors group cursor-pointer ${
//                 isOpen ? 'px-3 py-2' : 'justify-center py-2'
//               }`}
//               title={!isOpen ? email || '' : ''}
//             >
//               {/* User Icon */}
//               <div
//                 className={`flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-medium ${
//                   isOpen ? 'w-8 h-8 mr-3 text-sm' : 'w-8 h-8 text-sm'
//                 }`}
//               >
//                 {getUserInitials()}
//               </div>

//               {/* Username & Email */}
//               {isOpen && (
//                 <div className="flex flex-col flex-1">
//                   <span className="text-sm font-medium text-white dark:text-gray-300">
//                     {username}
//                   </span>
//                   <span className="text-xs text-white dark:text-gray-400">
//                     {getSubscriptionPlanName()}
//                   </span>
//                 </div>
//               )}
//             </div>

//             {/* Popup Menu */}
//             {menuOpen && (
//               <div
//                 className={`fixed z-50 bottom-16 left-4 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-bottom-2`}
//               >
//                 {/* User Info Section */}
//                 <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
//                   <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//                   <span className="text-xs mt-1 text-gray-700 dark:text-gray-300 truncate">
//                     {email}
//                   </span>
//                 </div>
//                 {/* Theme Toggle */}
//                 <button
//                   onClick={() => {
//                     setTheme(theme === 'dark' ? 'light' : 'dark');
//                   }}
//                   className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//                 >
//                   {theme === 'dark' ? (
//                     <Sun className="w-4 h-4 text-yellow-400" />
//                   ) : (
//                     <Moon className="w-4 h-4 text-blue-500" />
//                   )}
//                   {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
//                 </button>

//                 {/* Settings Link */}
//                 <Link
//                   href="/dashboard/setting"
//                   className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   <Settings className="w-4 h-4" />
//                   Settings
//                 </Link>
//  <Link
//             href="/dashboard/plandetail"
//                   className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//                        onClick={() => setMenuOpen(false)}
//      >
//             <ClipboardList className="w-4 h-4"/>
//             <span>Plan Detail</span>
//           </Link>
//                 {/* Pricing Link */}
//                 <Link
//                   href="/dashboard/pricing"
//                   className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   <CreditCard className="w-4 h-4" />
//                   Pricing
//                 </Link>

//                 {/* Logout */}
//                 <button
//                   onClick={handleSignOut}
//                   className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//         <style jsx global>{`
//           /* For Webkit browsers (Chrome, Safari) */
//           ::-webkit-scrollbar {
//             width: 6px;
//             background-color: transparent;
//           }
//           ::-webkit-scrollbar-thumb {
//             background-color: #4b5563; /* gray-600 */
//             border-radius: 3px;
//           }
//           ::-webkit-scrollbar-thumb:hover {
//             background-color: #6b7280; /* gray-500 */
//           }
//           /* For Firefox */
//           * {
//             scrollbar-width: thin;
//             scrollbar-color: #4b5563 transparent; /* thumb and track */
//           }
//         `}</style>
//       </div>
//     </>
//   );
// }

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import imageUrl from "../../public/images/legal-icon .png";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import {
  X,
  Home,
  DollarSign,
  LogOut,
  Clock,
  Menu,
  Sparkles,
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
  FileText,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

import axios from "axios";
import Cookies from "js-cookie";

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

export function Sidebar({
  isSidebarOpen,
}: {
  isSidebarOpen: (open: boolean) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [chats, setChats] = useState<any[]>([]);
  const [filteredChats, setFilteredChats] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingChatId, setEditingChatId] = useState<string | null>(null);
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
          toast.error("Failed to load plan details");
        }
      } catch (error) {
        toast.error("Error fetching plan details");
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

  // Close menu when clicking outside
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

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // Fix: Only close sidebar when clicking outside, but not when clicking on interactive elements
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // Don't close sidebar if clicking on:
      // - Profile section or menu
      // - Chat history items or their interactive elements (edit/delete buttons)
      // - Search bar
      if (
        profileSectionRef.current?.contains(target) ||
        menuRef.current?.contains(target) ||
        chatsSectionRef.current?.contains(target) ||
        target.closest("input") || // Search input
        target.closest("button") || // Any buttons in sidebar
        target.closest("a") // Any links in sidebar
      ) {
        return;
      }

      if (window.innerWidth <= 768 && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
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

  const fetchChats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      console.log(token, "history");

      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res, "history");
      const data = res.data;
      if (res.status === 200 && data.result) {
        setChats(data.result);
      } else {
        // toast.error(data.message || "Failed to load chat history.");
      }
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        localStorage.removeItem("token");
        Cookies.remove("token", { path: "/" });

        router.push("/login");
      } else {
        console.error("An error occurred while fetching chats:", error);
        // Optionally show a toast or log error
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteChat = async (chatId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // Prevent event from bubbling
      e.preventDefault(); // Prevent any default behavior
    }

    try {
      const token = localStorage.getItem("token");

      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/delete_chat/${chatId}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.status === 200) {
        toast.success("Chat deleted successfully");
        setChats(chats.filter((chat) => chat.id !== chatId));
      } else {
        toast.error(res.data.message || "Failed to delete chat.");
      }
    } catch (error) {
      toast.error("Failed to delete chat. Check your connection.");
    }
  };

  const startEditing = (
    chatId: string,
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

  const cancelEditing = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    setEditingChatId(null);
    setNewChatTitle("");
  };

  const saveChatTitle = async (chatId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }

    if (!newChatTitle.trim()) {
      toast.error("Chat title cannot be empty");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/edit_agent_chat/${chatId}`,
        {
          title: newChatTitle.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.status === 200) {
        toast.success("Chat title updated successfully");
        setChats(
          chats.map((chat) =>
            chat.id === chatId ? { ...chat, title: newChatTitle.trim() } : chat
          )
        );
        setEditingChatId(null);
        setNewChatTitle("");
      } else {
        toast.error(res.data.message || "Failed to update chat title.");
      }
    } catch (error: any) {
      console.error("Edit chat error:", error);
      if (error.response && error.response.status === 401) {
        localStorage.removeItem("token");
        Cookies.remove("token", { path: "/" });
        router.push("/login");
      } else {
        toast.error("Failed to update chat title. Check your connection.");
      }
    }
  };

  const handleSignOut = async () => {
    try {
      const token = localStorage.getItem("token");
      Cookies.remove("token", { path: "/" });

      console.log(token);
      if (!token) {
        toast.error("No active session found");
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
        toast.error("Failed to sign out. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred during sign out");
      console.error("Sign out error:", error);
    }
  };

  const handleSidebarUpdate = () => {
    fetchChats();
  };

  useEffect(() => {
    const handleChatUpdated = () => {
      fetchChats();
    };

    window.addEventListener("chatUpdated", handleChatUpdated);

    return () => {
      window.removeEventListener("chatUpdated", handleChatUpdated);
    };
  }, []);
  useEffect(() => {
    fetchChats();
  }, []);

  const clearSearch = () => {
    setSearchQuery("");
  };

  const toggleProfileMenu = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event from bubbling up to sidebar
    setMenuOpen(!menuOpen);
  };

  // Handle chat link click - close sidebar on mobile after navigation
  const handleChatClick = (e: React.MouseEvent) => {
    if (window.innerWidth <= 768) {
      // Small delay to allow the navigation to start before closing sidebar
      setTimeout(() => {
        setIsOpen(false);
      }, 100);
    }
  };

  // Handle edit/delete button clicks - prevent sidebar close
  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // Don't close sidebar for action buttons
  };

  return (
    <>
      {/* Mobile Menu Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-50 bg-[#6f00ff] text-white p-2 rounded-full shadow-lg hover:bg-[#5a00cc] transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 bg-gray-900 text-white w-72 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-40 border-r border-gray-800 flex flex-col`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-gray-900">
          <div className="flex items-center">
            <div className="bg-[#D3D3D3] p-2 rounded-lg">
              <Image src={imageUrl} height={30} width={30} alt="legal logo" />
            </div>
            <div className="text-xl font-bold ml-3 bg-gradient-to-r from-[#6f00ff] to-purple-300 bg-clip-text text-transparent">
              LegalAI
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-4 px-2 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
          >
            <Home className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
            <span>Dashboard</span>
          </Link>
          <Link
            href="/dashboard/contracts"
            className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
          >
            <FileText className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
            <span>My Contracts</span>
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="mt-6 px-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-10 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#6f00ff] focus:ring-1 focus:ring-[#6f00ff] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Recent Chats Section */}
        <div
          ref={chatsSectionRef}
          className="mt-4 px-4 flex-1 overflow-hidden flex flex-col"
        >
          <div className="flex items-center text-gray-400 mb-3">
            <Clock className="w-5 h-5 mr-2" />
            <h3 className="font-medium text-sm tracking-wider">
              Chat History
              {searchQuery && (
                <span className="text-xs text-gray-500 ml-1">
                  ({filteredChats.length} found)
                </span>
              )}
            </h3>
          </div>

          {filteredChats.length > 0 ? (
            <div className="space-y-2 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-500">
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
                    className="group p-3 bg-gray-800/80 rounded-lg hover:bg-gray-700/80 transition-colors border border-gray-700 hover:border-gray-600"
                  >
                    <div className="flex items-start">
                      <Link
                        href={`/dashboard/history/${chat.id}`}
                        passHref
                        className="flex-1 min-w-0"
                        onClick={handleChatClick}
                      >
                        <div className="flex items-start">
                          <div className="bg-[#6f00ff]/20 p-1.5 rounded-lg mr-3 group-hover:bg-[#6f00ff]/30 transition-colors">
                            <Sparkles className="w-4 h-4 text-[#6f00ff]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            {editingChatId === chat.id ? (
                              <input
                                type="text"
                                value={newChatTitle}
                                onChange={(e) =>
                                  setNewChatTitle(e.target.value)
                                }
                                className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-[#6f00ff]"
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    saveChatTitle(chat.id);
                                  } else if (e.key === "Escape") {
                                    cancelEditing();
                                  }
                                }}
                                autoFocus
                                onClick={(e) => e.stopPropagation()}
                              />
                            ) : (
                              <p className="text-sm font-medium text-gray-100 truncate">
                                {chat.title || "New Chat"}
                              </p>
                            )}
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-xs text-gray-400">
                                {formatTimeAgo(chat.created_at)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                      <div
                        className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={handleActionClick}
                      >
                        {editingChatId === chat.id ? (
                          <>
                            <button
                              onClick={(e) => saveChatTitle(chat.id, e)}
                              className="text-gray-400 hover:text-green-500 p-1"
                              title="Save"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => cancelEditing(e)}
                              className="text-gray-400 hover:text-red-500 p-1"
                              title="Cancel"
                            >
                              <CloseIcon className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={(e) =>
                                startEditing(chat.id, chat.title, e)
                              }
                              className="text-gray-400 hover:text-blue-500 p-1"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => deleteChat(chat.id, e)}
                              className="text-gray-400 hover:text-red-500 p-1"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 text-center">
              <div className="bg-gray-800/50 p-4 rounded-full mb-3">
                {searchQuery ? (
                  <Search className="w-6 h-6 text-gray-500" />
                ) : (
                  <Clock className="w-6 h-6 text-gray-500" />
                )}
              </div>
              <p className="text-sm text-gray-300">
                {searchQuery
                  ? "No matching chats found"
                  : "No chat history yet"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {searchQuery
                  ? "Try a different search term"
                  : "Your conversations will appear here"}
              </p>
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="mt-2 text-xs text-[#6f00ff] hover:text-[#5a00cc] transition-colors"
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
          className="p-3 border-t border-gray-800 relative"
        >
          {/* Profile Trigger */}
          <div
            onClick={toggleProfileMenu}
            className="flex items-center px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors group cursor-pointer"
            title={email || ""}
          >
            <div className="flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-medium w-8 h-8 mr-3 text-sm">
              {getUserInitials()}
            </div>
            <div className="flex flex-col flex-1">
              <span className="text-sm font-medium text-white">{username}</span>
              <span className="text-xs text-gray-400">
                {getSubscriptionPlanName()}
              </span>
            </div>
          </div>

          {/* Profile Popup Menu - Rendered inside sidebar but positioned absolutely */}
          {menuOpen && (
            <div
              ref={menuRef}
              className="absolute bottom-16 left-4 right-4 w-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-bottom-2 z-50"
            >
              {/* User Info Section */}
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

              {/* Theme Toggle */}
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

              {/* Settings Link */}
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

              {/* Pricing Link */}
              <Link
                href="/dashboard/pricing"
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setMenuOpen(false)}
              >
                <CreditCard className="w-4 h-4" />
                Pricing
              </Link>

              {/* Logout */}
              <button
                onClick={() => {
                  handleSignOut();
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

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
      `}</style>
    </>
  );
}
