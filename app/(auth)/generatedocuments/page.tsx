

// "use client";

// import { useState, useEffect, Suspense } from "react";
// import axios from "axios";
// import { toast } from "sonner";
// import { motion } from "framer-motion";
// import { useSearchParams, usePathname, useRouter } from "next/navigation";
// import Image from "next/image";
// import { FollowUpQuestion } from "@/components/custom/followup-question";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { ArrowUpIcon } from "@/components/custom/icons";
// import { Sidebar } from "@/components/custom/sidebar";

// export default function Page() {
//   const [apiId, setApiId] = useState<string | null>(null);
//   const [inputQuery, setInputQuery] = useState<string>("");
//   const [suggestedActions, setSuggestedActions] = useState<
//     { id: string; title: string; label: string; action: string }[]
//   >([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const searchParams = useSearchParams();
//   const pathname = usePathname();
//   const router = useRouter();

//   useEffect(() => {
//     const fetchSuggestedActions = async () => {
//       setIsLoading(true);
//       try {
//         const response = await axios.get(
//           `${process.env.NEXT_PUBLIC_API_URL}/legal/get_contract_templates`,
//           {
//             headers: {
//               "Content-Type": "application/json",
//             },
//           }
//         );

//         if (response.data.status === 200) {
//           setSuggestedActions(
//             response.data.result.map((template: { id: string; template_name: string }) => ({
//               id: template.id,
//               title: template.template_name,
//               label: `Generate ${template.template_name} contract`,
//               action: `Use template ID: ${template.id}`,
//             }))
//           );
//         }
//       } catch (error) {
//         toast.error("Failed to fetch contract templates");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchSuggestedActions();
//   }, []);

//   const handleActionClick = (query: string) => {
//     setInputQuery(query);
//     localStorage.setItem("legal_input_query", query);
//     setApiId(Date.now().toString());
//   };

//   const handleSubmit = (query: string) => {
//     if (!query.trim()) return;
//     setInputQuery(query);
//     localStorage.setItem("legal_input_query", query);
//     setApiId(Date.now().toString());
//   };

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main Content */}
//       <main className="flex-1 flex flex-col ml-0 md:ml-64 transition-all duration-300">
//         {apiId ? (
//           <div className="flex-1 flex flex-col h-full">
//             <FollowUpQuestion inputQuery={inputQuery} />
//           </div>
//         ) : (
//           <div className="flex-1 flex flex-col items-center justify-center p-6">
//             {/* Hero Section */}
//             <motion.div 
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="text-center mb-12"
//             >
//               <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-4">
//                 Legal Contract Assistant
//               </h1>
//               <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
//                 Generate, review, and customize legal contracts with AI assistance
//               </p>
//             </motion.div>

//             {/* Template Grid */}
//             {isLoading ? (
//               <div className="flex justify-center items-center h-64">
//                 <div className="animate-pulse flex space-x-4">
//                   <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-12 w-12"></div>
//                 </div>
//               </div>
//             ) : (
//               <>
//                 <motion.div 
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="w-full max-w-6xl"
//                 >
//                   <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 px-4">
//                     Start with a template
//                   </h2>
                  
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
//                     {suggestedActions.map((action, index) => (
//                       <motion.div
//                         key={action.id}
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: index * 0.1 }}
//                         whileHover={{ y: -5 }}
//                         className="relative group"
//                       >
//                         <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         <button
//                           onClick={() => handleActionClick(action.title)}
//                           className="relative w-full h-full text-left bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
//                         >
//                           <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
//                             <svg
//                               xmlns="http://www.w3.org/2000/svg"
//                               className="h-6 w-6 text-purple-600 dark:text-purple-400"
//                               fill="none"
//                               viewBox="0 0 24 24"
//                               stroke="currentColor"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={2}
//                                 d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                               />
//                             </svg>
//                           </div>
//                           <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
//                             {action.title}
//                           </h3>
//                           <p className="text-gray-500 dark:text-gray-400 text-sm">
//                             {action.label}
//                           </p>
//                           <div className="mt-4 text-xs text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                             Click to generate
//                           </div>
//                         </button>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </motion.div>

//                 {/* Custom Query Input */}
//                 <motion.div 
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.3 }}
//                   className="w-full max-w-2xl mt-16 px-4"
//                 >
//                   <div className="relative">
//                     <textarea
//                       placeholder="Or describe your custom contract needs..."
//                       value={inputQuery}
//                       onChange={(e) => setInputQuery(e.target.value)}
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter" && !e.shiftKey) {
//                           e.preventDefault();
//                           handleSubmit(inputQuery);
//                         }
//                       }}
//                       className="w-full p-5 pr-14 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800  dark:focus:ring-purple-800/50 resize-none text-gray-800 dark:text-white shadow-sm hover:shadow-md transition-all duration-300"
//                       style={{
//                         minHeight: "60px",
//                         maxHeight: "200px",
//                       }}
//                     />
//                     <Button
//                       onClick={() => handleSubmit(inputQuery)}
//                       disabled={!inputQuery.trim()}
//                       className={`absolute right-3 bottom-3 rounded-full p-2 h-10 w-10 transition-all duration-300 ${
//                         inputQuery.trim()
//                           ? "bg-purple-600 hover:bg-purple-700 text-white"
//                           : "bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
//                       }`}
//                     >
//                       <ArrowUpIcon size={18} />
//                     </Button>
//                   </div>
//                   <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
//                     Press Enter or click the button to submit
//                   </p>
//                 </motion.div>
//               </>
//             )}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }







"use client";

import { useState, useEffect, Suspense } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { FollowUpQuestion } from "@/components/custom/followup-question";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "@/components/custom/icons";
import { Sidebar } from "@/components/custom/sidebar";

// This ensures the page is rendered on each request
export const dynamic = 'force-dynamic';

function LegalContractAssistant() {
  const [apiId, setApiId] = useState<string | null>(null);
  const [inputQuery, setInputQuery] = useState<string>("");
  const [suggestedActions, setSuggestedActions] = useState<
    { id: string; title: string; label: string; action: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const fetchSuggestedActions = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/legal/get_contract_templates`,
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
              label: `Generate ${template.template_name} contract`,
              action: `Use template ID: ${template.id}`,
            }))
          );
        }
      } catch (error) {
        toast.error("Failed to fetch contract templates");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggestedActions();
  }, []);

  const handleActionClick = (query: string) => {
    setInputQuery(query);
    localStorage.setItem("legal_input_query", query);
    setApiId(Date.now().toString());
  };

  const handleSubmit = (query: string) => {
    if (!query.trim()) return;
    setInputQuery(query);
    localStorage.setItem("legal_input_query", query);
    setApiId(Date.now().toString());
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col ml-0 md:ml-64 transition-all duration-300">
        {apiId ? (
          <div className="flex-1 flex flex-col h-full">
            <FollowUpQuestion inputQuery={inputQuery} />
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6">
            {/* Hero Section */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-4">
                Legal Contract Assistant
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
                Generate, review, and customize legal contracts with AI assistance
              </p>
            </motion.div>

            {/* Template Grid */}
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-pulse flex space-x-4">
                  <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-12 w-12"></div>
                </div>
              </div>
            ) : (
              <>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full max-w-6xl"
                >
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 px-4">
                    Start with a template
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
                    {suggestedActions.map((action, index) => (
                      <motion.div
                        key={action.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="relative group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <button
                          onClick={() => handleActionClick(action.title)}
                          className="relative w-full h-full text-left bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
                        >
                          <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-6 w-6 text-purple-600 dark:text-purple-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                            {action.title}
                          </h3>
                          <p className="text-gray-500 dark:text-gray-400 text-sm">
                            {action.label}
                          </p>
                          <div className="mt-4 text-xs text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Click to generate
                          </div>
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Custom Query Input */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="w-full max-w-2xl mt-16 px-4"
                >
                  <div className="relative">
                    <textarea
                      placeholder="Or describe your custom contract needs..."
                      value={inputQuery}
                      onChange={(e) => setInputQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSubmit(inputQuery);
                        }
                      }}
                      className="w-full p-5 pr-14 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800  dark:focus:ring-purple-800/50 resize-none text-gray-800 dark:text-white shadow-sm hover:shadow-md transition-all duration-300"
                      style={{
                        minHeight: "60px",
                        maxHeight: "200px",
                      }}
                    />
                    <Button
                      onClick={() => handleSubmit(inputQuery)}
                      disabled={!inputQuery.trim()}
                      className={`absolute right-3 bottom-3 rounded-full p-2 h-10 w-10 transition-all duration-300 ${
                        inputQuery.trim()
                          ? "bg-purple-600 hover:bg-purple-700 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <ArrowUpIcon size={18} />
                    </Button>
                  </div>
                  <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
                    Press Enter or click the button to submit
                  </p>
                </motion.div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

// This is the default export that wraps your component with Suspense
export default function Page() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
      <LegalContractAssistant />
    </Suspense>
  );
}