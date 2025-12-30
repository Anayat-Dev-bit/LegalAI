"use client";

import { Sidebar } from "@/components/custom/sidebar";
import { CheckCircle2, Rocket, Mail, Clock, Heart } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import axios from "axios";
import { toast } from "sonner";
import Error from "../../../../public/images/errorIcon.svg";
import Image from "next/image";
import Success from "../../../../public/images/Success Icon (1).svg";

// This ensures the page is rendered on each request
export const dynamic = "force-dynamic";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const priceId = searchParams.get("plan_id");
  const [isLoading, setIsLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("success");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("Authentication required", { position: "top-right" });
          window.location.href = "/login";
          return;
        }

        const formData = new FormData();
        formData.append("session_id", sessionId || "");
        formData.append("plan_id", priceId || "");

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/client_handler/checkout_success`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (response.status === 200) {
          setIsVerified(true);
          setPaymentStatus("success");
        } else {
          setIsVerified(false);

          setPaymentStatus("declined");

          toast.error("Payment verification failed", { position: "top-right" });
        }
      } catch (error) {
        setIsVerified(false);
        setPaymentStatus("declined");
        console.error("Verification error:", error);
        toast.error("Error verifying payment", { position: "top-right" });
      } finally {
        setIsLoading(false);
      }
    };

    if (sessionId && priceId) {
      verifyPayment();
    } else {
      setIsLoading(false);
    }
  }, [sessionId, priceId]);

  if (isLoading) {
    return (
      <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }
  const handleMouseOver = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hoverColor: string
  ) => {
    const target = e.currentTarget;
    target.style.backgroundColor = hoverColor;
  };

  const handleMouseOut = (
    e: React.MouseEvent<HTMLAnchorElement>,
    originalColor: string
  ) => {
    const target = e.currentTarget;
    target.style.backgroundColor = originalColor;
  };
  if (!isVerified) {
    return (
      <div className="flex-1 ml-0 p-6 md:p-10 overflow-auto flex items-center justify-center">
        {/* Success Card */}
        {paymentStatus === "success" && isVerified ? (
          <div
            className="
          w-[280px] h-[260px]
          sm:w-[320px] sm:h-[300px]
          md:w-[380px] md:h-[340px]
          lg:w-[420px] lg:h-[360px]
          rounded-2xl p-6 shadow-md flex flex-col items-center justify-center text-center
        border bg-white backdrop-blur-md
        "
          >
            {/* Icon */}
            <div
              className="
    flex items-center justify-center mb-4
    
  "
            >
              <Image
                src={Success}
                alt="Success Icon"
                width={40}
                height={40}
                className="w-12 h-12 md:w-10 md:h-10 lg:w-12 lg:h-12"
              />
            </div>

            {/* Title */}
            <p className="text-sm md:text-base text-gray-700 mb-2">
              Payment Success!
            </p>

            {/* Heading */}
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-900 mb-3">
              Congratulations!
            </h2>

            {/* Description */}
            <p className="text-xs md:text-sm text-gray-500 mb-6">
              Your subscription is now active!
            </p>

            {/* Button */}
            <Link
              href="/dashboard"
              className="w-28 md:w-32 py-2 rounded-lg font-medium text-white transition-colors flex justify-center items-center text-center"
              style={{ backgroundColor: "#003366" }}
              onMouseOver={(e) => handleMouseOver(e, "#002b59")}
              onMouseOut={(e) => handleMouseOut(e, "#003366")}
            >
              Continue
            </Link>
          </div>
        ) : (
          /* Declined Card */
          <div
            className="
          w-[280px] h-[260px]
          sm:w-[320px] sm:h-[300px]
          md:w-[380px] md:h-[340px]
          lg:w-[420px] lg:h-[360px]
          rounded-2xl p-6 shadow-md flex flex-col items-center justify-center text-center
          bg-[#FCE8E8] border border-[#F5C2C2]
        "
          >
            {/* Icon */}
            <div
              className="
    flex items-center justify-center mb-4
    
  "
            >
              <Image
                src={Error}
                alt="error Icon"
                width={40}
                height={40}
                className="w-12 h-12 md:w-10 md:h-10 lg:w-12 lg:h-12"
              />
            </div>

            {/* Title */}
            <p className="text-sm md:text-base text-gray-700 mb-2">
              Payment Declined!
            </p>

            {/* Heading */}
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-indigo-600 mb-3">
              Uh Oh!
            </h2>

            {/* Description */}
            <p className="text-xs md:text-sm text-gray-500 mb-6">
              Your subscription was declined!
            </p>

            {/* Button */}
            <Link
              href="/pricing"
              className="w-28 md:w-32 py-2 rounded-lg font-medium text-white transition-colors text-center"
              style={{ backgroundColor: "#d9534f" }}
              onMouseOver={(e) => handleMouseOver(e, "#b52d2a")}
              onMouseOut={(e) => handleMouseOut(e, "#d9534f")}
            >
              Try Again
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 ml-0 p-6 md:p-10 overflow-auto flex items-center justify-center">
      {/* Success Card */}
      {paymentStatus === "success" && isVerified ? (
        <div
          className="
          w-[280px] h-[260px]
          sm:w-[320px] sm:h-[300px]
          md:w-[380px] md:h-[340px]
          lg:w-[420px] lg:h-[360px]
          rounded-2xl p-6 shadow-md flex flex-col items-center justify-center text-center
        border bg-white backdrop-blur-md
        "
        >
          {/* Icon */}
          <div
            className="
    flex items-center justify-center mb-4
    
  "
          >
            <Image
              src={Success}
              alt="Success Icon"
              width={40}
              height={40}
              className="w-12 h-12 md:w-10 md:h-10 lg:w-12 lg:h-12"
            />
          </div>

          {/* Title */}
          <p className="text-sm md:text-base text-gray-700 mb-2">
            Payment Success!
          </p>

          {/* Heading */}
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-indigo-600 mb-3">
            Congratulations!
          </h2>

          {/* Description */}
          <p className="text-xs md:text-sm text-gray-500 mb-6">
            Your subscription is now active!
          </p>

          {/* Button */}
          <Link
            href="/dashboard"
            className="w-28 md:w-32 py-2 rounded-lg font-medium bg-gradient-to-r from-indigo-600 to-purple-500 hover:from-indigo-700 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center  text-white transition-colors flex justify-center items-center text-center"
            style={{ backgroundColor: "#003366" }}
            onMouseOver={(e) => handleMouseOver(e, "#002b59")}
            onMouseOut={(e) => handleMouseOut(e, "#003366")}
          >
            Continue
          </Link>
        </div>
      ) : (
        /* Declined Card */
        <div
          className="
          w-[280px] h-[260px]
          sm:w-[320px] sm:h-[300px]
          md:w-[380px] md:h-[340px]
          lg:w-[420px] lg:h-[360px]
          rounded-2xl p-6 shadow-md flex flex-col items-center justify-center text-center
          bg-[#FCE8E8] border border-[#F5C2C2]
        "
        >
          {/* Icon */}
          <div
            className="
    flex items-center justify-center mb-4
    
  "
          >
            <Image
              src={Error}
              alt="error Icon"
              width={40}
              height={40}
              className="w-12 h-12 md:w-10 md:h-10 lg:w-12 lg:h-12"
            />
          </div>

          {/* Title */}
          <p className="text-sm md:text-base text-gray-700 mb-2">
            Payment Declined!
          </p>

          {/* Heading */}
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-blue-900 mb-3">
            Uh Oh!
          </h2>

          {/* Description */}
          <p className="text-xs md:text-sm text-gray-500 mb-6">
            Your subscription was declined!
          </p>

          {/* Button */}
          <Link
            href="/pricing"
            className="w-28 md:w-32 py-2 rounded-lg font-medium text-white transition-colors text-center"
            style={{ backgroundColor: "#d9534f" }}
            onMouseOver={(e) => handleMouseOver(e, "#b52d2a")}
            onMouseOut={(e) => handleMouseOut(e, "#d9534f")}
          >
            Try Again
          </Link>
        </div>
      )}
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Suspense
        fallback={
          <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        }
      >
        <SuccessContent />
      </Suspense>
    </div>
  );
}
