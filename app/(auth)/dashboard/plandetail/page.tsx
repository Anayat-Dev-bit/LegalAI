"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import axios from "axios";
import { FaCrown, FaGem, FaCheck, FaSearch } from "react-icons/fa";
import { FiFileText, FiClock } from "react-icons/fi";
import { Sidebar } from "@/components/custom/sidebar";
import Link from "next/link";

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

export default function PlanDetails() {
  const [credits, setCredits] = useState<UserCredits | null>(null);
  const [loading, setLoading] = useState(true);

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

        if (res.data.status === 200) {
          setCredits(res.data.result);
        } else {
          toast.error("Failed to load plan details", { position: "top-right" });
        }
      } catch (error) {
        toast.error("Error fetching plan details"), { position: "top-right" };
        console.error("Fetch credits error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCredits();
  }, []);

  const getPlanIcon = () => {
    if (!credits) return null;

    if (credits.subscription_plan.toLowerCase().includes("premium")) {
      return <FaGem className="text-purple-700 text-2xl" />;
    } else if (credits.subscription_plan.toLowerCase().includes("business")) {
      return <FaCrown className="text-amber-500 text-2xl" />;
    }
    return <FaCheck className="text-blue-500 text-2xl" />;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!credits) {
    return (
      <div className="flex min-h-screen">
        <div className="flex-1 flex items-center justify-center p-8 text-gray-600 dark:text-gray-300">
          No active subscription found. Please subscribe to a plan.
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="flex-1 p-6 md:p-8 mt-10">
        <div className="max-w-4xl mx-auto ">
          {/* Plan Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-6 rounded-xl shadow-md text-white mb-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="bg-white/20 p-3 rounded-lg">
                  {getPlanIcon()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {credits.subscription_plan}
                  </h2>
                  <p className="text-purple-100">Active Plan</p>
                </div>
              </div>
              <div className="text-center md:text-right bg-white/10 p-3 rounded-lg">
                <p className="text-sm text-purple-100">Expires on</p>
                <p className="font-semibold">{credits.expiry_date}</p>
              </div>
            </div>
          </div>

          {/* Credits Overview */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
                Credits Overview
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Contract Credits */}
                <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg border border-gray-200 dark:border-gray-600">
                  <Link href="/dashboard/contracts" className="block">
                    {" "}
                    <div className="flex items-center mb-4">
                      <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-full mr-3">
                        <FiFileText className="text-purple-500 dark:text-purple-300" />
                      </div>
                      <h4 className="font-medium text-gray-800 dark:text-white">
                        Contract Credits
                      </h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                        <span className="text-gray-600 dark:text-gray-300">
                          Total:
                        </span>
                        <span className="font-semibold">
                          {credits.credits_given}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                        <span className="text-gray-600 dark:text-gray-300">
                          Used:
                        </span>
                        <span className="font-semibold">
                          {credits.credits_used}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <span className="text-gray-600 dark:text-gray-300">
                          Remaining:
                        </span>
                        <span
                          className={`font-semibold ${
                            credits.credits_remaining <
                            credits.credits_given * 0.2
                              ? "text-red-500"
                              : "text-green-500"
                          }`}
                        >
                          {credits.credits_remaining}
                        </span>
                      </div>
                    </div>
                  </Link>{" "}
                </div>

                {/* Search Credits */}
                <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full mr-3">
                      <FaSearch className="text-blue-500 dark:text-blue-300" />
                    </div>
                    <h4 className="font-medium text-gray-800 dark:text-white">
                      Search Credits
                    </h4>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                      <span className="text-gray-600 dark:text-gray-300">
                        Total:
                      </span>
                      <span className="font-semibold">
                        {credits.search_credits_given}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-600">
                      <span className="text-gray-600 dark:text-gray-300">
                        Used:
                      </span>
                      <span className="font-semibold">
                        {credits.search_credits_used}
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 dark:text-gray-300">
                        Remaining:
                      </span>
                      <span
                        className={`font-semibold ${
                          credits.search_credits_remaining <
                          credits.search_credits_given * 0.2
                            ? "text-red-500"
                            : "text-green-500"
                        }`}
                      >
                        {credits.search_credits_remaining}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Indicators */}
              {/* <div className="space-y-4">
                <div className="flex items-start p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div className={`p-2 rounded-full mr-3 mt-1 ${
                    credits.credits_consumed ? "bg-red-100 text-red-500 dark:bg-red-900/50" : "bg-green-100 text-green-500 dark:bg-green-900/50"
                  }`}>
                    <FaCheck className="text-sm" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 dark:text-white mb-1">
                      {credits.credits_consumed ? "All credits used" : "Credits available"}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {credits.credits_consumed 
                        ? "You've used all your contract credits" 
                        : `You have ${credits.credits_remaining} contract credits remaining`}
                    </p>
                  </div>
                </div>

                <div className="flex items-start p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div className={`p-2 rounded-full mr-3 mt-1 ${
                    credits.credits_expired ? "bg-red-100 text-red-500 dark:bg-red-900/50" : "bg-green-100 text-green-500 dark:bg-green-900/50"
                  }`}>
                    <FiClock className="text-sm" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 dark:text-white mb-1">
                      {credits.credits_expired ? "Plan expired" : "Plan active"}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {credits.credits_expired 
                        ? "Your subscription has expired" 
                        : `Expires on ${credits.expiry_date}`}
                    </p>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
