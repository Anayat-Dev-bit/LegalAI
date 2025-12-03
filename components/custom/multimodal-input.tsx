"use client";

import { useState, useEffect } from "react";
import { FollowUpQuestion } from "./followup-question";
import axios from "axios";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";
import { motion } from "framer-motion";
import { ArrowUpIcon, PaperclipIcon, StopIcon } from "./icons";
import { Button } from "../ui/button";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

import { Suspense } from "react";

export function MultimodalInput() {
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
            response.data.result.map(
              (template: { id: string; template_name: string }) => ({
                id: template.id,
                title: template.template_name,
                label: `Use the ${template.template_name} template`,
                action: `Use template ID: ${template.id}`,
              })
            )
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
    <Suspense fallback={<div>Loading...</div>}>
      <div>
        {apiId ? (
          <FollowUpQuestion inputQuery={inputQuery} />
        ) : (
          <div>
            <div
              className="grid grid-cols-1 p-4 md:p-0 lg:pd-0 xl:p-0 xxl:p-0 sm:grid-cols-2 gap-4 w-full md:px-0 mx-auto md:max-w-[500px] mt-4 "
              style={{ height: "600px", overflowY: "auto" }}
            >
              {suggestedActions.map((action, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.05 * index }}
                >
                  <button
                    onClick={() => handleSuggestedActionClick(action.title)}
                    className="border-none bg-muted/50 w-full text-left border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 rounded-lg p-3 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex flex-col"
                  >
                    <span className="font-medium">{action.title}</span>
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {action.label}
                    </span>
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="mt-0 md:mt-2 lg:mt-2 xl:mt-2 xxl:mt-2 relative">
              <Textarea
                placeholder="Type your query..."
                value={inputQuery}
                onChange={(e) => {
                  setInputQuery(e.target.value);
                  e.target.style.height = "auto";
                  e.target.style.height = `${Math.min(
                    e.target.scrollHeight,
                    200
                  )}px`;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault(); // Prevents new line
                    handleTextAreaSubmit(inputQuery);
                  }
                }}
                className="overflow-y-auto resize-none rounded-lg text-base bg-muted border-none"
                style={{
                  minHeight: "24px",
                  maxHeight: "200px",
                  width: "100%",
                }}
              />
              <Button
                onClick={() => handleTextAreaSubmit(inputQuery)}
                className="absolute bottom-1 sm:bottom-2 right-2 rounded-full p-1.5 h-fit text-white"
                style={{ backgroundColor: "#6f00ff" }}
              >
                <ArrowUpIcon size={14} />
              </Button>
            </div>
            <div>
              {/* Draft Legal Document Button */}
              <button
                type="button" // Prevents page reload
                onClick={handleToggleDraft}
                className={`mt-2 py-2 px-4 rounded-md text-white  transition-all ${
                  isDraftEnabled
                    ? "bg-[#6f00ff] hover:bg-[#008f76] cursor-pointer"
                    : "bg-gray-400 cursor-pointer opacity-70"
                }`}
              >
                {isDraftEnabled ? "Draft Legal Document" : "Enable Draft"}
              </button>
            </div>

            <style jsx>{`
              @media (max-width: 640px) {
                div {
                  position: fixed;
                  bottom: 0;
                  left: 0;
                  right: 0;
                  padding: 8px;
                  background: #f5f5f5; /* Adjust background as needed */
                  z-index: 50;
                }
              }
            `}</style>
          </div>
        )}
      </div>
    </Suspense>
  );
}
