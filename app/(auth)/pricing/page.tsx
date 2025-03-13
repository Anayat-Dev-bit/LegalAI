"use client";

import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";

export default function Page() {
  const [planType, setPlanType] = useState("monthly");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Dummy data for pricing plans
  const dummyPricingData = [
    {
      plan_id: "1",
      plane_name_ui: "Basic Plan",
      price: "$10/month",
      discount: "",
      health_dashboard: "Access to Health Dashboard",
      notifications_alerts: "Email Notifications & Alerts",
      file_upload: "5 files",
      file_size: "Up to 10MB per file",
      report_generation: "Basic Report Generation",
      medical_chatbot: "Limited Medical Chatbot Access",
      expiry_date: "30 days",
      price_id: "price_1",
    },
    {
      plan_id: "2",
      plane_name_ui: "Pro Plan",
      price: "$25/month",
      discount: "Save 20%",
      health_dashboard: "Advanced Health Dashboard",
      notifications_alerts: "SMS & Email Notifications",
      file_upload: "20 files",
      file_size: "Up to 50MB per file",
      report_generation: "Advanced Report Generation",
      medical_chatbot: "Full Medical Chatbot Access",
      expiry_date: "30 days",
      price_id: "price_2",
    },
    {
      plan_id: "3",
      plane_name_ui: "Enterprise Plan",
      price: "$50/month",
      discount: "Save 30%",
      health_dashboard: "Full Health Dashboard",
      notifications_alerts: "All Notifications & Alerts",
      file_upload: "Unlimited files",
      file_size: "Up to 100MB per file",
      report_generation: "Unlimited Report Generation",
      medical_chatbot: "Full Medical Chatbot Access",
      expiry_date: "30 days",
      price_id: "price_3",
    },
  ];

  const handlePlanChange = (type: string) => {
    setPlanType(type);
  };

  const handleSubmit = (price_id: string, title: string) => {
    toast.success(`Selected Plan: ${title} (Price ID: ${price_id})`);
    // Add your payment logic here
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-6xl rounded-2xl bg-white p-6 shadow-lg dark:bg-zinc-900">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <h3 className="text-2xl font-semibold dark:text-zinc-50">Pricing Plans</h3>
          <p className="text-sm text-gray-500 dark:text-zinc-400">
            Choose a plan that works best for you!
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => handlePlanChange("monthly")}
            className={`rounded-lg px-6 py-2 text-sm font-medium transition-all ${
              planType === "monthly"
                ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-700"
            }`}
          >
            Monthly Plan
          </button>
          <button
            onClick={() => handlePlanChange("yearly")}
            className={`rounded-lg px-6 py-2 text-sm font-medium transition-all ${
              planType === "yearly"
                ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-700"
            }`}
          >
            Yearly Plan
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dummyPricingData.map((plan) => (
            <div
              key={plan.plan_id}
              className={`rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 ${
                hoveredCard === plan.plan_id ? "scale-105" : "scale-100"
              }`}
              onMouseEnter={() => setHoveredCard(plan.plan_id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <h4 className="text-center text-xl font-semibold dark:text-zinc-50">
                {plan.plane_name_ui}
              </h4>
              <p className="mt-4 text-center text-3xl font-bold dark:text-zinc-50">
                {plan.price}
                {plan.discount && (
                  <span className="ml-2 text-sm text-green-500">{plan.discount}</span>
                )}
              </p>
              <hr className="my-4 border-zinc-200 dark:border-zinc-800" />
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  {plan.health_dashboard}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  {plan.notifications_alerts}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  File Upload: {plan.file_upload}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  File Size: {plan.file_size}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  {plan.report_generation}
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✔</span>
                  {plan.medical_chatbot}
                </li>
              </ul>
              <hr className="my-4 border-zinc-200 dark:border-zinc-800" />
              <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                Expire Date: {plan.expiry_date}
              </p>
              <button
                onClick={() => handleSubmit(plan.price_id, plan.plane_name_ui)}
                className="mt-6 w-full rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-100"
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
          Need help choosing a plan?{" "}
          <Link
            href="/contact"
            className="font-semibold text-zinc-900 hover:underline dark:text-zinc-50"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}