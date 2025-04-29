// "use client";

// import { Sidebar } from "@/components/custom/sidebar";
// import { Eye, EyeOff, Lock, LogOut, Settings, Shield } from "lucide-react";
// import { useRouter } from 'next/navigation';
// import { useState } from 'react';
// import { toast } from "sonner";
// import axios from "axios";

// export default function SettingsPage() {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(false);
//   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     router.push('/login');
//     toast.success("You've been signed out successfully");
//   };

//   const handleChangePassword = async (formData: FormData) => {
//     const old_password = formData.get("currentPassword") as string;
//     const new_password = formData.get("newPassword") as string;
//     const confirm_password = formData.get("confirmPassword") as string;

//     if (new_password !== confirm_password) {
//       toast.error("Passwords don't match");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const url = `${process.env.NEXT_PUBLIC_API_URL}/auth/api/change_password`;
//       console.log("Change Password API URL:", url);

//       const response = await axios.put(url, {
//         old_password,
//         new_password
//       }, {
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//         }
//       });

//       console.log(response, "password change");

//       if (response.data.status === 200) {
//         toast.success('Password changed successfully!');
//         // Clear form by reloading the page
//         router.refresh();
//       } else {
//         toast.error(response.data.message || 'Failed to change password');
//       }
//     } catch (error: any) {
//       if (error.response?.status === 401) {
//         toast.error("Current password is incorrect");
//       } else if (error.response.data.status === 400) {
//         toast.error(error.response.data.message || "Invalid password format");
//       } else {
//         toast.error("Failed to change password. Please try again.");
//       }
//       console.error("Password change error:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
//       <Sidebar />
      
//       <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
//         <div className="max-w-4xl mx-auto">
//           {/* Header */}
//           <div className="flex items-center mb-8">
//             <Settings className="w-8 h-8 text-[#03399e] dark:text-blue-400 mr-3" />
//             <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Account Settings</h1>
//           </div>

//           {/* Password Reset Card */}
//           <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden mb-8">
//             <div className="bg-gradient-to-r from-[#03399e] to-[#022b7a] p-6 flex items-center">
//               <Lock className="w-6 h-6 text-white mr-3" />
//               <h2 className="text-xl font-semibold text-white">Change Password</h2>
//             </div>
            
//             <div className="p-6 md:p-8">
//               <form action={handleChangePassword}>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                   <div>
//                     <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                       Current Password
//                     </label>
//                     <div className="relative">
//                       <input
//                         type={showCurrentPassword ? "text" : "password"}
//                         id="currentPassword"
//                         name="currentPassword"
//                         className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-[#03399e] focus:border-transparent pr-10"
//                         required
//                       />
//                       <button
//                         type="button"
//                         className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400"
//                         onClick={() => setShowCurrentPassword(!showCurrentPassword)}
//                       >
//                         {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                       </button>
//                     </div>
//                   </div>
//                   <div>
//                     <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                       New Password
//                     </label>
//                     <div className="relative">
//                       <input
//                         type={showNewPassword ? "text" : "password"}
//                         id="newPassword"
//                         name="newPassword"
//                         className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-[#03399e] focus:border-transparent pr-10"
//                         required
//                         minLength={8}
//                       />
//                       <button
//                         type="button"
//                         className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400"
//                         onClick={() => setShowNewPassword(!showNewPassword)}
//                       >
//                         {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
                
//                 <div className="mb-8">
//                   <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
//                     Confirm New Password
//                   </label>
//                   <div className="relative">
//                     <input
//                       type={showConfirmPassword ? "text" : "password"}
//                       id="confirmPassword"
//                       name="confirmPassword"
//                       className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-[#03399e] focus:border-transparent pr-10"
//                       required
//                       minLength={8}
//                     />
//                     <button
//                       type="button"
//                       className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400"
//                       onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     >
//                       {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                     </button>
//                   </div>
//                 </div>
                
//                 <button
//                   type="submit"
//                   disabled={isLoading}
//                   className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-[#03399e] to-[#022b7a] text-white font-medium rounded-xl hover:from-[#022b7a] hover:to-[#011a4d] transition-all shadow-lg disabled:opacity-70 flex items-center justify-center"
//                 >
//                   {isLoading ? (
//                     <>
//                       <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                       </svg>
//                       Updating...
//                     </>
//                   ) : 'Update Password'}
//                 </button>
//               </form>
//             </div>
//           </div>

//           {/* Logout Card */}
//           <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
//             <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 flex items-center">
//               <LogOut className="w-6 h-6 text-white mr-3" />
//               <h2 className="text-xl font-semibold text-white">Session</h2>
//             </div>
            
//             <div className="p-6 md:p-8">
//               <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//                 <div className="mb-4 md:mb-0">
//                   <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-2">Sign out from your account</h3>
//                   <p className="text-gray-600 dark:text-gray-400">
//                     You'll need to sign in again to access your account.
//                   </p>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors shadow-md flex items-center justify-center"
//                 >
//                   <LogOut className="w-5 h-5 mr-2" />
//                   Sign Out
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Account Security Tips */}
//           <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-6">
//             <div className="flex items-start">
//               <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1 mr-3" />
//               <div>
//                 <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">Security Tips</h3>
//                 <ul className="list-disc list-inside space-y-2 text-blue-700 dark:text-blue-300">
//                   <li>Use a strong, unique password</li>
//                   <li>Enable two-factor authentication if available</li>
//                   <li>Never share your password with anyone</li>
//                   <li>Change your password regularly</li>
//                 </ul>
//               </div>
            
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }











"use client";

import { Sidebar } from "@/components/custom/sidebar";
import { Eye, EyeOff, Lock, LogOut, Settings, Shield } from "lucide-react";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from "sonner";
import axios from "axios";
import { motion } from "framer-motion";
import { FaRocket } from "react-icons/fa";

export default function SettingsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
    toast.success("You've been signed out successfully");
  };

  const handleChangePassword = async (formData: FormData) => {
    const old_password = formData.get("currentPassword") as string;
    const new_password = formData.get("newPassword") as string;
    const confirm_password = formData.get("confirmPassword") as string;

    if (new_password !== confirm_password) {
      toast.error("Passwords don't match");
      return;
    }

    setIsLoading(true);

    try {
      const url = `${process.env.NEXT_PUBLIC_API_URL}/auth/api/change_password`;
      console.log("Change Password API URL:", url);

      const response = await axios.put(url, {
        old_password,
        new_password
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        }
      });

      console.log(response, "password change");

      if (response.data.status === 200) {
        toast.success('Password changed successfully!');
        router.refresh();
      } else {
        toast.error(response.data.message || 'Failed to change password');
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        toast.error("Current password is incorrect");
      } else if (error.response.data.status === 400) {
        toast.error(error.response.data.message || "Invalid password format");
      } else {
        toast.error("Failed to change password. Please try again.");
      }
      console.error("Password change error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Sidebar />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto"
      >
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center mb-8"
          >
            <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-2 rounded-lg mr-4">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300">
              Account Settings
            </h1>
          </motion.div>

          {/* Password Reset Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative group mb-8"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-300"></div>
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-6 flex items-center">
                <Lock className="w-6 h-6 text-white mr-3" />
                <h2 className="text-xl font-semibold text-white">Change Password</h2>
              </div>
              
              <div className="p-6 md:p-8">
                <form action={handleChangePassword}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? "text" : "password"}
                          id="currentPassword"
                          name="currentPassword"
                          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-10"
                          required
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        >
                          {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? "text" : "password"}
                          id="newPassword"
                          name="newPassword"
                          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-10"
                          required
                          minLength={8}
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </motion.div>
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="mb-8"
                  >
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        name="confirmPassword"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-10"
                        required
                        minLength={8}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </motion.div>
                  
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-medium rounded-xl hover:from-purple-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 flex items-center justify-center"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Updating...
                      </>
                    ) : 'Update Password'}
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>

          {/* Logout Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative group mb-8"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-300"></div>
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-gradient-to-r from-red-500 to-pink-600 p-6 flex items-center">
                <LogOut className="w-6 h-6 text-white mr-3" />
                <h2 className="text-xl font-semibold text-white">Session</h2>
              </div>
              
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-2">Sign out from your account</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      You'll need to sign in again to access your account.
                    </p>
                  </div>
                  <motion.button
                    onClick={handleLogout}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-medium rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Sign Out
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Account Security Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-200 dark:border-purple-800/50 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-start">
              <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-2 rounded-lg mr-4">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-purple-800 dark:text-purple-200 mb-2">Security Tips</h3>
                <ul className="list-disc list-inside space-y-2 text-purple-700 dark:text-purple-300">
                  <li>Use a strong, unique password</li>
                  <li>Enable two-factor authentication if available</li>
                  <li>Never share your password with anyone</li>
                  <li>Change your password regularly</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Premium Feature Suggestion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-200 dark:border-indigo-800/50 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-start">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-500 p-2 rounded-lg mr-4">
                <FaRocket className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-indigo-800 dark:text-indigo-200 mb-2">Upgrade to Premium</h3>
                <p className="text-indigo-700 dark:text-indigo-300 mb-3">
                  Unlock advanced security features and priority support with our Premium plan.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-500 text-white rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all"
                >
                  Explore Premium Features
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}