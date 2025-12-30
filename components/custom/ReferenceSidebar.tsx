"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Link, CircleArrowRight } from "lucide-react";

export interface ReferenceItem {
  title: string;
  url: string;
}

interface ReferencesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  contractId: number | null;
  cachedReferences: Record<number, ReferenceItem[]>;
  setCachedReferences: React.Dispatch<
    React.SetStateAction<Record<number, ReferenceItem[]>>
  >;
}

export default function ReferencesSidebar({
  isOpen,
  onClose,
  contractId,
  cachedReferences,
  setCachedReferences,
}: ReferencesSidebarProps) {
  const [references, setReferences] = useState<ReferenceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen || !contractId) return;

    // Check if references for this contract are already cached
    if (cachedReferences[contractId]) {
      setReferences(cachedReferences[contractId]);
      return;
    }

    const fetchReferences = async () => {
      setLoading(true);
      setError("");
      setReferences([]);

      try {
        const token = localStorage.getItem("token");
        console.log("Token:", token);

        if (!token) {
          setError("Authentication token not found");
          setLoading(false);
          return;
        }

        const response = await axios.post(
          `http://192.168.18.43:8002/legal/search_legal_precedents/${contractId}`,
          { contract_id: contractId },
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        console.log("API Response:", response.data);

        if (
          response.data?.result?.cases &&
          Array.isArray(response.data.result.cases)
        ) {
          setReferences(response.data.result.cases);

          // Save to cache
          setCachedReferences((prev) => ({
            ...prev,
            [contractId]: response.data.result.cases,
          }));
        } else {
          setReferences([]);
          setError("No valid references found");
        }
      } catch (err: any) {
        console.error("References API error:", err);
        console.error(" Full error response:", err.response);
        if (err.response?.data?.message) {
          setError(err.response.data.message);
        } else if (err.response?.status) {
          setError(`API failed with status ${err.response.status}`);
        } else {
          setError("Failed to load references");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchReferences();
  }, [isOpen, contractId, cachedReferences, setCachedReferences]);

  return (
    <div
      className={`fixed top-0 right-0 h-full w-72 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white shadow-xl transform transition-transform duration-300 z-50
      ${isOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-[22px] border-b border-gray-300 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <Link size={20} />
          <h2 className="text-lg font-semibold">References</h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
        >
          <CircleArrowRight size={20} />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4 overflow-y-auto h-full flex flex-col">
        {loading && (
          <p className="text-sm text-gray-500 text-center mt-10">
            Loading references...
          </p>
        )}

        {error && (
          <p className="text-sm text-red-500 text-center mt-10">{error}</p>
        )}

        {!loading && !error && references.length === 0 && (
          <p className="text-sm text-gray-500 text-center mt-10">
            No references found for this contract.
          </p>
        )}

        {references.map((item, index) => (
          <div
            key={index}
            className="bg-gray-200 dark:bg-gray-700 p-3 rounded-lg"
          >
            {/* Title: max 2 lines */}
            <p className="font-semibold text-sm mb-1 line-clamp-2">
              {item.title}
            </p>

            {/* URL: max 1 line */}
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 text-xs truncate block"
            >
              {item.url}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
