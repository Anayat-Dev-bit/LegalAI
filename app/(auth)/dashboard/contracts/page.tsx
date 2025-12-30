"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import axios from "axios";
import {
  FaFileContract,
  FaSearch,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { FiCalendar, FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";

interface Contract {
  id: number;
  input_query: string;
  created_at: string;
}

interface ContractsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    status: number;
    message: string;
    result: Contract[];
  };
}

export default function ContractsPage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [filtered, setFiltered] = useState<Contract[]>([]); // <--- ADDED
  const [search, setSearch] = useState(""); // <--- ADDED
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const router = useRouter();
  const { isOpen } = useSidebar();

  const contractsPerPage = 10;

  useEffect(() => {
    fetchContracts(currentPage);
  }, [currentPage]);

  // FILTERING LOGIC — LOCAL SEARCH
  // useEffect(() => {
  //   if (search.trim() === "") {
  //     setFiltered(contracts);
  //   } else {
  //     const lower = search.toLowerCase();
  //     const matches = contracts.filter((c) =>
  //       c.input_query.toLowerCase().includes(lower)
  //     );

  //     setFiltered(matches);
  //   }
  // }, [search, contracts]);
  useEffect(() => {
    // 1️⃣ remove duplicate contracts by ID
    const uniqueContracts = Array.from(
      new Map(contracts.map((c) => [c.id, c])).values()
    );

    // 2️⃣ apply search on unique list
    if (search.trim() === "") {
      setFiltered(uniqueContracts);
    } else {
      const lower = search.toLowerCase();
      const matches = uniqueContracts.filter((c) =>
        c.input_query.toLowerCase().includes(lower)
      );
      setFiltered(matches);
    }
  }, [contracts, search]);

  const fetchContracts = async (page: number) => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      toast.error("Please log in to view contracts", { position: "top-right" });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get<ContractsResponse>(
        `${process.env.NEXT_PUBLIC_API_URL}/legal/get_all_contracts?page=${page}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.results.status === 200) {
        setContracts(res.data.results.result);
        // setFiltered(res.data.results.result);
        setTotalCount(res.data.count);
        setTotalPages(Math.ceil(res.data.count / contractsPerPage));
      } else {
        toast.error("Failed to load contracts");
      }
    } catch (error) {
      toast.error("Error fetching contracts", { position: "top-right" });
      console.error("Fetch contracts error:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const truncateText = (text: string, maxLength: number) =>
    text.length <= maxLength ? text : text.substring(0, maxLength) + "...";

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <main
        className={`flex-1 p-6 md:p-8 mt-10 transition-all duration-300 ${
          isOpen ? "md:ml-64" : "ml-0"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  My Contracts
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  View and manage all your generated contracts
                </p>
              </div>

              {/* 🌟 SEARCH BAR ADDED HERE */}
              <div className="relative w-72">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search contracts..."
                  className="w-full px-4 py-2 pl-10 text-sm border rounded-lg shadow-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
                <FaSearch className="absolute left-3 top-3 text-gray-400 dark:text-gray-500" />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg mr-3">
                    <FaFileContract className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Total Contracts
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {totalCount}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg mr-3">
                    <FiCalendar className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Current Page
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {currentPage} of {totalPages}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                  <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg mr-3">
                    <FaSearch className="text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Showing
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {filtered.length} contracts
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contracts List */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
                Generated Contracts
              </h3>

              {/* If search returns empty */}
              {filtered.length === 0 ? (
                <div className="text-center py-12">
                  <FaSearch className="mx-auto text-4xl text-gray-400 dark:text-gray-500 mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No matching contracts
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400">
                    Try a different search keyword.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {filtered.map((contract) => (
                      <div
                        key={contract.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer group"
                        onClick={() => {
                          toast.info(
                            `Opening contract: ${contract.input_query}`,
                            { position: "top-right" }
                          );
                          router.push(
                            `/dashboard/contracts-detail?id=${contract.id}`
                          );
                        }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-lg group-hover:bg-purple-200 dark:group-hover:bg-purple-800 transition-colors">
                            <FaFileContract className="text-purple-600 dark:text-purple-400 text-xl" />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                              {truncateText(contract.input_query, 60)}
                            </h4>
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                              <FiCalendar className="mr-1" />
                              <span>{formatDate(contract.created_at)}</span>
                            </div>
                          </div>
                        </div>
                        <FiArrowUpRight className="text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                      </div>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Showing {(currentPage - 1) * contractsPerPage + 1} to{" "}
                        {Math.min(currentPage * contractsPerPage, totalCount)}{" "}
                        of {totalCount} contracts
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400"
                        >
                          <FaChevronLeft className="mr-1" />
                          Previous
                        </button>

                        <div className="flex items-center space-x-1">
                          {Array.from(
                            { length: Math.min(5, totalPages) },
                            (_, i) => {
                              let pageNum;
                              if (totalPages <= 5) pageNum = i + 1;
                              else if (currentPage <= 3) pageNum = i + 1;
                              else if (currentPage >= totalPages - 2)
                                pageNum = totalPages - 4 + i;
                              else pageNum = currentPage - 2 + i;

                              return (
                                <button
                                  key={pageNum}
                                  onClick={() => handlePageChange(pageNum)}
                                  className={`px-3 py-2 text-sm font-medium rounded-lg ${
                                    currentPage === pageNum
                                      ? "bg-purple-600 text-white"
                                      : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400"
                                  }`}
                                >
                                  {pageNum}
                                </button>
                              );
                            }
                          )}
                        </div>

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400"
                        >
                          Next
                          <FaChevronRight className="ml-1" />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
