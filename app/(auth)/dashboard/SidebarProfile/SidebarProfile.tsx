// "use client";

// import { useRef, useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   User,
//   Sun,
//   Moon,
//   Settings,
//   ClipboardList,
//   CreditCard,
//   LogOut,
// } from "lucide-react";
// import { useTheme } from "next-themes";
// import { toast } from "sonner";
// import Cookies from "js-cookie";
// import axios from "axios";

// interface SidebarProfileProps {
//   username: string | null;
//   email: string | null;
//   planName: string;
//   menuOpen: boolean;
//   setMenuOpen: (v: boolean) => void;
//   getUserInitials: () => string;
// }

// export function SidebarProfile({
//   username,
//   email,
//   planName,
//   menuOpen,
//   setMenuOpen,
//   getUserInitials,
// }: SidebarProfileProps) {
//   const menuRef = useRef<HTMLDivElement>(null);
//   const profileRef = useRef<HTMLDivElement>(null);
//   const { theme, setTheme } = useTheme();
//   const [showLogoutPopup, setShowLogoutPopup] = useState(false);

//   // close on outside click
//   useEffect(() => {
//     function handleClickOutside(e: MouseEvent) {
//       if (
//         menuRef.current &&
//         !menuRef.current.contains(e.target as Node) &&
//         profileRef.current &&
//         !profileRef.current.contains(e.target as Node)
//       ) {
//         setMenuOpen(false);
//       }
//     }

//     if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [menuOpen, setMenuOpen]);
//   const handleSignOut = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       Cookies.remove("token", { path: "/" });

//       console.log(token);
//       if (!token) {
//         toast.error("No active session found", { position: "top-right" });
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
//       );
//       console.log(res);

//       if (res.status === 200) {
//         localStorage.removeItem("token");
//         window.location.href = "/login";
//       } else {
//         toast.error("Failed to sign out. Please try again.", {
//           position: "top-right",
//         });
//       }
//     } catch (error) {
//       toast.error("An error occurred during sign out", {
//         position: "top-right",
//       });
//       console.error("Sign out error:", error);
//     }
//   };

//   return (
//     <div ref={profileRef} className="relative">
//       {/* PROFILE TRIGGER */}
//       <div
//         onClick={() => setMenuOpen(!menuOpen)}
//         className="flex items-center px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
//       >
//         <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center text-sm font-medium mr-3">
//           {getUserInitials()}
//         </div>

//         <div className="flex flex-col">
//           {/* <span className="text-sm font-medium">{username}</span>
//           <span className="text-xs text-gray-500">{planName}</span> */}
//           <span className="text-sm font-medium text-black dark:text-white">
//             {username}
//           </span>
//           <span className="text-xs text-gray-500 dark:text-gray-400">
//             {getSubscriptionPlanName()}
//           </span>
//         </div>
//       </div>

//       {/* DROPDOWN */}
//       {menuOpen && (
//         <div
//           ref={menuRef}
//           className="absolute bottom-16 left-10 w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-2 animate-in fade-in slide-in-from-bottom-2 z-50"
//         >
//           {/* User Info Section */}
//           <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
//             <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
//             <div className="flex flex-col">
//               <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                 {username}
//               </span>
//               <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
//                 {email}
//               </span>
//             </div>
//           </div>

//           {/* Theme Toggle */}
//           <button
//             onClick={() => {
//               setTheme(theme === "dark" ? "light" : "dark");
//               setMenuOpen(false);
//             }}
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//           >
//             {theme === "dark" ? (
//               <Sun className="w-4 h-4 text-yellow-400" />
//             ) : (
//               <Moon className="w-4 h-4 text-blue-500" />
//             )}
//             {theme === "dark" ? "Light Mode" : "Dark Mode"}
//           </button>
//           {/* Settings Link */}
//           <Link
//             href="/dashboard/setting"
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//             onClick={() => setMenuOpen(false)}
//           >
//             <Settings className="w-4 h-4" />
//             Settings
//           </Link>
//           <Link
//             href="/dashboard/plandetail"
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//             onClick={() => setMenuOpen(false)}
//           >
//             <ClipboardList className="w-4 h-4" />
//             <span>Plan Detail</span>
//           </Link>
//           {/* Pricing Link */}
//           <Link
//             href="/dashboard/pricing"
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
//             onClick={() => setMenuOpen(false)}
//           >
//             <CreditCard className="w-4 h-4" />
//             Pricing
//           </Link>
//           {/* Logout */}
//           <button
//             onClick={() => {
//               setShowLogoutPopup(true); // OPEN CONFIRMATION MODAL
//               setMenuOpen(false);
//             }}
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800"
//           >
//             <LogOut className="w-4 h-4" />
//             Logout
//           </button>
//         </div>
//       )}

//       {showLogoutPopup && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
//           <div className="bg-white dark:bg-gray-800 px-6 py-5 rounded-xl shadow-xl w-80">
//             <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
//               Logout?
//             </h3>
//             <p className="text-sm text-gray-600 dark:text-gray-300 mb-5">
//               Are you sure you want to logout from your account?
//             </p>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setShowLogoutPopup(false)}
//                 className="px-4 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-black dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={() => {
//                   setShowLogoutPopup(false);
//                   handleSignOut(); // CALL LOGOUT FUNCTION
//                 }}
//                 className="px-4 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-500"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
