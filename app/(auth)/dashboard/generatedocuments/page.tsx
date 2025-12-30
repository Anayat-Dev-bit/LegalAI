"use client";

import { useState, useEffect, Suspense } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FollowUpQuestion } from "@/components/custom/followup-question";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "@/components/custom/icons";
import { useSidebar } from "../context/SidebarContext";
import { FilePlus, Loader2 } from "lucide-react";

export const dynamic = "force-dynamic";

function LegalContractAssistant() {
  const [apiId, setApiId] = useState<string | null>(null);
  const [inputQuery, setInputQuery] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [suggestedActions, setSuggestedActions] = useState<
    { id: string; title: string; label: string; action: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newContractName, setNewContractName] = useState("");
  const { isOpen } = useSidebar();
  const router = useRouter();

  useEffect(() => {
    const fetchSuggestedActions = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/legal/get_contract_templates`,
          { headers: { "Content-Type": "application/json" } }
        );

        if (response.data.status === 200) {
          setSuggestedActions(
            response.data.result.map(
              (template: { id: string; template_name: string }) => ({
                id: template.id,
                title: template.template_name,
                label: `Generate ${template.template_name} contract`,
                action: `Use template ID: ${template.id}`,
              })
            )
          );
        }
      } catch (error) {
        toast.error("Failed to fetch contract templates", {
          position: "top-right",
        });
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

  const handleNewContractSubmit = () => {
    if (!newContractName.trim()) return;
    setInputQuery(newContractName);
    localStorage.setItem("legal_input_query", newContractName);
    setApiId(Date.now().toString());
    setIsModalOpen(false);
  };

  // Filtered templates
  const filteredTemplates = suggestedActions.filter((item) =>
    item.title.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <main
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-0"
        } `}
      >
        {apiId ? (
          <div className="flex-1 flex flex-col h-full">
            <FollowUpQuestion inputQuery={inputQuery} />
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6">
            {/* Hero */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-4">
                Legal Contract Assistant
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
                Generate, review, and customize legal contracts with AI
                assistance
              </p>
            </motion.div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                {/* Lucide Icon Spinner */}
                <Loader2 className="w-12 h-12 text-purple-500 dark:text-blue-400 animate-spin" />

                {/* Loader Text */}
                <p className="text-gray-600 dark:text-gray-300 font-medium">
                  Loading contracts...
                </p>
              </div>
            ) : (
              <>
                {/* Header + Search */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-full max-w-6xl"
                >
                  <div className="flex items-center justify-between px-4 mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                      Start with a template
                    </h2>
                    <div className="relative w-64">
                      <input
                        type="text"
                        placeholder="Search templates..."
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                      />
                      <svg
                        className="absolute right-3 top-2.5 h-5 w-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
                    {/* New Contract Card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -5 }}
                      className="relative group"
                    >
                      <button
                        onClick={() => setIsModalOpen(true)}
                        className="relative w-full h-full text-left rounded-xl p-6 border border-purple-700 shadow-lg transition-all duration-300 flex flex-col items-center justify-center bg-gradient-to-br from-purple-300 to-blue-400 dark:from-purple-700 dark:to-blue-800 hover:from-purple-400 hover:to-blue-500 dark:hover:from-purple-800 dark:hover:to-blue-900 text-white dark:text-white"
                      >
                        {/* Icon */}
                        <div className="bg-white/30 dark:bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                          <FilePlus className="w-6 h-6 text-white" />
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-semibold mb-0 text-center">
                          Generate Your Own Contract
                        </h3>
                      </button>
                    </motion.div>

                    {/* Template Cards */}
                    {filteredTemplates.length === 0 ? (
                      <div className="col-span-full text-center py-10 text-gray-500 dark:text-gray-400">
                        No templates match your search.
                      </div>
                    ) : (
                      filteredTemplates.map((action, index) => (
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
                      ))
                    )}
                  </div>
                </motion.div>

                {/* Modal */}
                {isModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-[500px] max-w-full shadow-lg">
                      {/* Modal Header */}
                      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 text-center">
                        Create with AI
                      </h2>
                      {/* Input Label */}
                      <p className="text-gray-600 dark:text-gray-300 mb-4 text-center">
                        What type of document do you want to create?
                      </p>
                      {/* Input Field */}
                      <input
                        type="text"
                        placeholder="or describe your custom contract needs..."
                        value={newContractName}
                        onChange={(e) => setNewContractName(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleNewContractSubmit();
                          }
                        }}
                      />
                      {/* Buttons */}
                      <div className="flex justify-end space-x-3 mt-4">
                        <Button
                          variant="outline"
                          onClick={() => setIsModalOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleNewContractSubmit}
                          disabled={!newContractName.trim()}
                        >
                          Create
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-screen">
          Loading...
        </div>
      }
    >
      <LegalContractAssistant />
    </Suspense>
  );
}
