
// "use client";


// import { useState, useEffect } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import imageUrl from "../../public/images/legal-icon .png";
// import { toast } from "sonner";
// import { X, Home, DollarSign, LogOut, Clock, Menu, Sparkles } from "lucide-react";
// import axios from "axios";

// export function Sidebar() {
//     const [isOpen, setIsOpen] = useState(true);
//   const [chats, setChats] = useState<any[]>([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     // Function to check screen size and close sidebar if needed
//     const checkScreenSize = () => {
//       if (window.innerWidth <= 768) { 
//         setIsOpen(false);
//       } else {
//         setIsOpen(true);
//       }
//     };

//     checkScreenSize();

//     window.addEventListener('resize', checkScreenSize);

//     return () => {
//       window.removeEventListener('resize', checkScreenSize);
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

//   const formatTimeAgo = (dateString: string) => {
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
//     if (diffInSeconds < 60) return "Just now";
//     if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
//     if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
//     if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    
//     return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
//   };
//   const fetchChats = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem("token");
  
//       if (!token) {
//         toast.error("Authentication token not found. Please log in.");
//         window.location.href = "/";
//         setLoading(false);
//         return;
//       }
  
//       const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`, {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });
  
//       const data = res.data;
//       if (res.status === 200 && data.result) {
//         setChats(data.result);
//         console.log(data.result);
//       } else {
//         toast.error(data.message || "Failed to load chat history.");
//       }
//     } catch (error) {
//       toast.error("Failed to load chat history. Check your connection.");
//     } finally {
//       setLoading(false);
//     }
//   };


//   useEffect(() => {
//     fetchChats();
//   }, []);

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
//             href="/" 
//             className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
//           >
//             <Home className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
//             <span>Dashboard</span>
//           </Link>
//           <Link 
//             href="/pricing" 
//             className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
//           >
//             <DollarSign className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
//             <span>Pricing</span>
//           </Link>
//           <button
//             className="flex items-center w-full px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
//             onClick={() => alert("Sign out clicked")}
//           >
//             <LogOut className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
//             <span>Sign Out</span>
//           </button>
//         </nav>

      
// {/* Recent Chats Section */}
// <div className="mt-6 px-4 flex-1 overflow-hidden flex flex-col">
//   <div className="flex items-center text-gray-400 mb-3">
//     <Clock className="w-5 h-5 mr-2" />
//     <h3 className="font-medium text-sm uppercase tracking-wider">Chat History</h3>
//   </div>
  
//   {loading ? (
//     <div className="flex flex-col items-center justify-center flex-1">
//       <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#6f00ff] mb-2"></div>
//       <span className="text-sm text-gray-400">Loading chats...</span>/legal/delete_chat/52
//     </div>
//   ) : chats.length > 0 ? (
//     <div className="space-y-2 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-500">
//       {chats
//         .slice()
//         .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
//         .map((chat) => (
//           <Link 
//             href={`/history/${chat.id}`} 
//             passHref
//             key={chat.id}
//             className="block p-3 bg-gray-800/80 rounded-lg hover:bg-gray-700/80 transition-colors group border border-gray-700 hover:border-gray-600"
//           >
//             <div className="flex items-start">
//               <div className="bg-[#6f00ff]/20 p-1.5 rounded-lg mr-3 group-hover:bg-[#6f00ff]/30 transition-colors">
//                 <Sparkles className="w-4 h-4 text-[#6f00ff]" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-100 truncate">
//                   {chat.title || "New Chat"}
//                 </p>
//                 <div className="flex justify-between items-center mt-1">
//                   <span className="text-xs text-gray-400">
//                     {formatTimeAgo(chat.created_at)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </Link>
//         ))}
//     </div>
//   ) : (
//     <div className="flex flex-col items-center justify-center flex-1 text-center">
//       <div className="bg-gray-800/50 p-4 rounded-full mb-3">
//         <Clock className="w-6 h-6 text-gray-500" />
//       </div>
//       <p className="text-sm text-gray-300">No chat history yet</p>
//       <p className="text-xs text-gray-500 mt-1">Your conversations will appear here</p>
//     </div>
//   )}
// </div>

// <style jsx global>{`
//   /* For Webkit browsers (Chrome, Safari) */
//   ::-webkit-scrollbar {
//     width: 6px;
//     background-color: transparent;
//   }
//   ::-webkit-scrollbar-thumb {
//     background-color: #4b5563; /* gray-600 *//legal/delete_chat/52
//     border-radius: 3px;
//   }
//   ::-webkit-scrollbar-thumb:hover {
//     background-color: #6b7280; /* gray-500 */
//   }
//   /* For Firefox */
//   * {
//     scrollbar-width: thin;
//     scrollbar-color: #4b5563 transparent; /* thumb and track */
//   }
// `}</style>
//         {/* Footer */}
//         <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
//           <p>LegalAI © {new Date().getFullYear()}</p>
//           <p className="mt-1">Powered by DatalyticsAI</p>
//         </div>
//       </div>
//     </>
//   );
// }


















"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import imageUrl from "../../public/images/legal-icon .png";
import { toast } from "sonner";
import { X, Home, DollarSign, LogOut, Clock, Menu, Sparkles, Trash2, Edit } from "lucide-react";
import axios from "axios";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [chats, setChats] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingChatId, setEditingChatId] = useState<string | null>(null);
  const [newChatTitle, setNewChatTitle] = useState("");

  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth <= 768) { 
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (window.innerWidth <= 768 && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const fetchChats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
  
      if (!token) {
        toast.error("Authentication token not found. Please log in.");
        window.location.href = "/";
        setLoading(false);
        return;
      }
  
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/legal/get_chats_history`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
  
      const data = res.data;
      if (res.status === 200 && data.result) {
        setChats(data.result);
      } else {
        // toast.error(data.message || "Failed to load chat history.");
      }
    } catch (error) {
      toast.error("Failed to load chat history. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const deleteChat = async (chatId: string) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Authentication token not found. Please log in.");
        return;
      }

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
        setChats(chats.filter(chat => chat.id !== chatId));
      } else {
        toast.error(res.data.message || "Failed to delete chat.");
      }
    } catch (error) {
      toast.error("Failed to delete chat. Check your connection.");
    }
  };

  const handleSignOut = async () => {
    try {
      const token = localStorage.getItem("token");
      console.log(token)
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

  useEffect(() => {
    fetchChats();
  }, []);

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-50 bg-[#6f00ff] text-white p-2 rounded-full shadow-lg hover:bg-[#5a00cc] transition-all"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      <div
        className={`fixed inset-y-0 left-0 bg-gray-900 text-white w-72 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 border-r border-gray-800 flex flex-col`}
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
            href="/" 
            className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
          >
            <Home className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
            <span>Dashboard</span>
          </Link>
          <Link 
            href="/pricing" 
            className="flex items-center px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
          >
            <DollarSign className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
            <span>Pricing</span>
          </Link>
          <button
            className="flex items-center w-full px-3 py-2.5 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors group"
            onClick={handleSignOut}
            >
            <LogOut className="w-5 h-5 mr-3 text-gray-400 group-hover:text-[#6f00ff]" />
            <span>Sign Out</span>
          </button>
        </nav>

        {/* Recent Chats Section */}
        <div className="mt-6 px-4 flex-1 overflow-hidden flex flex-col">
          <div className="flex items-center text-gray-400 mb-3">
            <Clock className="w-5 h-5 mr-2" />
            <h3 className="font-medium text-sm uppercase tracking-wider">Chat History</h3>
          </div>
          
          {loading ? (
            <div className="flex flex-col items-center justify-center flex-1">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#6f00ff] mb-2"></div>
              <span className="text-sm text-gray-400">Loading chats...</span>
            </div>
          ) : chats.length > 0 ? (
            <div className="space-y-2 flex-1 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-500">
              {chats
                .slice()
                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                .map((chat) => (
                  <div 
                    key={chat.id}
                    className="group p-3 bg-gray-800/80 rounded-lg hover:bg-gray-700/80 transition-colors border border-gray-700 hover:border-gray-600"
                  >
                 
                      <div className="flex items-start">
                        <Link 
                          href={`/history/${chat.id}`} 
                          passHref
                          className="flex-1 min-w-0"
                        >
                          <div className="flex items-start">
                            <div className="bg-[#6f00ff]/20 p-1.5 rounded-lg mr-3 group-hover:bg-[#6f00ff]/30 transition-colors">
                              <Sparkles className="w-4 h-4 text-[#6f00ff]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-100 truncate">
                                {chat.title || "New Chat"}
                              </p>
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-xs text-gray-400">
                                  {formatTimeAgo(chat.created_at)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                        <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         
                          <button
                            onClick={() => deleteChat(chat.id)}
                            className="text-gray-400 hover:text-red-500 p-1"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                   
                  </div>
                ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 text-center">
              <div className="bg-gray-800/50 p-4 rounded-full mb-3">
                <Clock className="w-6 h-6 text-gray-500" />
              </div>
              <p className="text-sm text-gray-300">No chat history yet</p>
              <p className="text-xs text-gray-500 mt-1">Your conversations will appear here</p>
            </div>
          )}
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
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
          <p>LegalAI © {new Date().getFullYear()}</p>
          <p className="mt-1">Powered by DatalyticsAI</p>
        </div>
      </div>
    </>
  );
}