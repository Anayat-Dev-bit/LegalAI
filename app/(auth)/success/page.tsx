// "use client";

// import { Sidebar } from "@/components/custom/sidebar";
// import { CheckCircle2, Rocket, Gift, Zap, Mail, Clock } from "lucide-react";
// import Link from "next/link";
// import { useSearchParams } from "next/navigation";

// export default function SuccessPage() {
//   const searchParams = useSearchParams();
//   const planName = searchParams.get("plan") || "Premium";
//   const isTrial = searchParams.get("trial") === "true";

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
//       <Sidebar />
      
//       <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
//         <div className="max-w-4xl mx-auto">
//           {/* Success Card */}
//           <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
//             {/* Header */}
//             <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center">
//               <div className="flex justify-center mb-4">
//                 <div className="bg-white/20 p-4 rounded-full">
//                   <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={1.5} />
//                 </div>
//               </div>
//               <h1 className="text-3xl font-bold text-white mb-2">
//                 {isTrial ? "Trial Started Successfully!" : "Payment Successful!"}
//               </h1>
//               <p className="text-white/90 text-lg">
//                 Welcome to {planName} Plan
//               </p>
//             </div>

//             {/* Content */}
//             <div className="p-8 md:p-10">
//               <div className="text-center mb-10">
//                 <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
//                   {isTrial 
//                     ? "Your 7-day trial has begun"
//                     : "Thank you for your purchase!"}
//                 </h2>
//                 <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//                   {isTrial
//                     ? "Explore all premium features for free. Upgrade anytime to continue after trial ends."
//                     : `You now have full access to all ${planName} features. Start exploring immediately!`}
//                 </p>
//               </div>

//               {/* Next Steps */}
//               <div className="mb-10">
//                 <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center justify-center">
//                   <Rocket className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
//                   What's Next?
//                 </h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-200 dark:border-gray-600">
//                     <div className="flex items-center mb-3">
//                       <Zap className="w-5 h-5 mr-2 text-yellow-500" />
//                       <h4 className="font-medium">Start Creating</h4>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300">
//                       Begin using your new features right away in your dashboard.
//                     </p>
//                   </div>
                  
//                   <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-200 dark:border-gray-600">
//                     <div className="flex items-center mb-3">
//                       <Mail className="w-5 h-5 mr-2 text-blue-500" />
//                       <h4 className="font-medium">Check Your Email</h4>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300">
//                       We've sent a confirmation with all the details about your plan.
//                     </p>
//                   </div>
                  
//                   <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-200 dark:border-gray-600">
//                     <div className="flex items-center mb-3">
//                       <Clock className="w-5 h-5 mr-2 text-purple-500" />
//                       <h4 className="font-medium">{isTrial ? "Trial Period" : "Billing Cycle"}</h4>
//                     </div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300">
//                       {isTrial
//                         ? "Your trial ends in 7 days. No charges unless you upgrade."
//                         : "Your subscription will automatically renew each month."}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Special Offer */}
//               {!isTrial && (
//                 <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl p-6 mb-10 border border-purple-200 dark:border-purple-900/50">
//                   <div className="flex items-start">
//                     <Gift className="w-6 h-6 mt-1 mr-3 text-purple-600 dark:text-purple-400 flex-shrink-0" />
//                     <div>
//                       <h4 className="font-semibold text-gray-800 dark:text-white mb-2">
//                         Special Welcome Gift
//                       </h4>
//                       <p className="text-gray-600 dark:text-gray-300 text-sm">
//                         As a new subscriber, you get <strong>5 bonus credits</strong> to use on any premium feature. 
//                         These will be added to your account within 24 hours.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* CTA Buttons */}
//               <div className="flex flex-col sm:flex-row justify-center gap-4">
//                 <Link
//                   href="/dashboard"
//                   className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-medium rounded-xl hover:from-purple-700 hover:to-blue-600 transition-all shadow-lg text-center"
//                 >
//                   Go to Dashboard
//                 </Link>
//                 <Link
//                   href="/features"
//                   className="px-8 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all text-center"
//                 >
//                   Explore Features
//                 </Link>
//               </div>
//             </div>

//             {/* Footer */}
//             <div className="bg-gray-50 dark:bg-gray-700/30 px-8 py-4 border-t border-gray-200 dark:border-gray-700 text-center">
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Need help? <Link href="/support" className="text-purple-600 dark:text-purple-400 hover:underline">Contact our support team</Link>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





"use client";

import { Sidebar } from "@/components/custom/sidebar";
import { CheckCircle2, Rocket, Mail, Clock, Heart } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const priceId = searchParams.get("plan_id");
  const [isLoading, setIsLoading] = useState(true);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("Authentication required");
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
        // console.log(response ,"success")

        if (response.status === 200) {
          setIsVerified(true);
        } else {
          toast.error("Payment verification failed");
        }
      } catch (error) {
        console.error("Verification error:", error);
        toast.error("Error verifying payment");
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
      <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <Sidebar />
        <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <Sidebar />
        <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
          <div className="text-center max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Payment Verification Failed
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              We couldn't verify your payment. Please contact support if the problem persists.
            </p>
            <Link
              href="/support"
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Sidebar />
      
      <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
        <div className="max-w-2xl mx-auto">
          {/* Success Card */}
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-4 rounded-full">
                  <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={1.5} />
                </div>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Thank You!
              </h1>
              <p className="text-white/90 text-lg">
                Your payment was successfully processed
              </p>
            </div>

            {/* Content */}
            <div className="p-8 md:p-10">
              <div className="text-center mb-10">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                  We appreciate your trust in us
                </h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
                  Your subscription is now active. You'll receive a confirmation email with all the details shortly.
                </p>
              </div>

              {/* Next Steps */}
              <div className="mb-10">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center justify-center">
                  <Rocket className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
                  What to do next?
                </h3>
                
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center mb-3">
                      <Heart className="w-5 h-5 mr-2 text-red-500" />
                      <h4 className="font-medium">Start Exploring</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Your account has been upgraded with premium features. Start using them right away!
                    </p>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-200 dark:border-gray-600">
                    <div className="flex items-center mb-3">
                      <Mail className="w-5 h-5 mr-2 text-blue-500" />
                      <h4 className="font-medium">Check Your Email</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      We've sent a receipt and subscription details to your registered email address.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  href="/dashboard"
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white font-medium rounded-xl hover:from-purple-700 hover:to-blue-600 transition-all shadow-lg text-center"
                >
                  Go to Dashboard
                </Link>
                <Link
                  href="/features"
                  className="px-8 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-all text-center"
                >
                  Explore Features
                </Link>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 dark:bg-gray-700/30 px-8 py-4 border-t border-gray-200 dark:border-gray-700 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Need help? <Link href="/support" className="text-purple-600 dark:text-purple-400 hover:underline">Contact our support team</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}