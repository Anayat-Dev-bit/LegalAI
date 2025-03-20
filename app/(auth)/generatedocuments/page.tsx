


"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
// import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { FollowUpQuestion } from "@/components/custom/followup-question";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon } from "@/components/custom/icons";
import { Sidebar } from "@/components/custom/sidebar";

export default function Page() {
    const [apiId, setApiId] = useState<string | null>(null);
    const [inputQuery, setInputQuery] = useState<string>("");
    const [suggestedActions, setSuggestedActions] = useState<
      { id: string; title: string; label: string; action: string }[]
    >([]);
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();
    const [isDraftEnabled, setIsDraftEnabled] = useState(true);
  
    useEffect(() => {
      const draftParam = searchParams.get("draft");
      setIsDraftEnabled(draftParam !== "disable"); // Default to enabled if not set
    }, [searchParams]);
  
    // Toggle function to update state and URL parameter
    const handleToggleDraft = () => {
      const newState = isDraftEnabled ? "disable" : "enable";
      setIsDraftEnabled(!isDraftEnabled);
  
      // Update the URL search params without reloading the page
      const newUrl = `${pathname}?draft=${newState}`;
      router.push(newUrl, { scroll: false });
    };
  
    // Fetch suggested actions from the backend
    useEffect(() => {
      const fetchSuggestedActions = async () => {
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
                label: `Use the ${template.template_name} template`,
                action: `Use template ID: ${template.id}`,
              }))
            );
          } else {
            throw new Error(response.data.message || "Failed to fetch templates");
          }
        } catch (error) {
          toast.error("Failed to fetch suggested actions. Please try again!");
        }
      };
  
      fetchSuggestedActions();
    }, []);
  
    const handleSuggestedActionClick = (query: string) => {
      setInputQuery(query);
      setApiId(Date.now().toString()); // Generate a unique ID for the session
    };
  
    const handleTextAreaSubmit = (query: string) => {
      setInputQuery(query);
      setApiId(Date.now().toString()); // Generate a unique ID for the session
    };
  

  return (
  
  <div className="flex min-h-screen bg-gray-100">
  {/* Sidebar */}
  <Sidebar />

  {/* Main Content */}
  <div className="flex-1 flex flex-col justify-center items-center p-4  md:p-8 ml-0 md:ml-64">
    {apiId ? (
      <FollowUpQuestion inputQuery={inputQuery} />
    ) : (
      <div className="w-full max-w-[800px] mx-auto">
        {/* Suggested Actions Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full  mt-8 overflow-x-hidden"
          style={{ overflowY: "auto" }}
        >
          {suggestedActions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.05 * index }}
              className="w-full"
            >
              <button
                onClick={() => handleSuggestedActionClick(action.title)}
                className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-4 text-base transition-transform duration-200 ease-in-out hover:scale-105 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex flex-col"
               
         >
                <span className="font-medium">{action.title}</span>
                <span className="text-zinc-500 dark:text-zinc-400">
                  {action.label}
                </span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Input Area */}
        <div className="mt-12 w-full max-w-[700px]  left-4  justify-center items-center relative">
          <Textarea
            placeholder="Type your query..."
            value={inputQuery}
            onChange={(e) => {
              setInputQuery(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault(); // Prevents new line
                handleTextAreaSubmit(inputQuery);
              }
            }}
  className="overflow-y-auto resize-none rounded-lg text-base bg-muted "
            
            style={{
              minHeight: "24px",
              maxHeight: "200px",
           borderColor:"#00a689"
            }}
          />
          <Button
            onClick={() => handleTextAreaSubmit(inputQuery)}
            className="absolute top-1/2 right-3 transform -translate-y-1/2 rounded-full p-2 h-fit text-white"
            style={{ backgroundColor: "#00a689" }}
          >
            <ArrowUpIcon size={16} />
          </Button>
        </div>
      </div>
    )}
  </div>
</div>

  );
}
