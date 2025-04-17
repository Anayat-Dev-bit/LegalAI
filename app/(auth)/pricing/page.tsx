

// "use client";

// import { useState } from "react";
// import { toast } from "sonner";
// import Link from "next/link";
// import { Sidebar } from "@/components/custom/sidebar";
// import { FaCrown, FaGem, FaRocket } from "react-icons/fa";
// import { FiCheck, FiZap } from "react-icons/fi";

// export default function Page() {
//   const [planType, setPlanType] = useState<"monthly" | "yearly">("monthly");
//   const [hoveredCard, setHoveredCard] = useState<string | null>(null);

//   const pricingPlans = [
//     {
//       id: "1",
//       name: "Starter",
//       icon: <FiZap className="text-yellow-500 text-xl" />,
//       monthlyPrice: "$10",
//       yearlyPrice: "$8",
//       features: [
//         "Basic Health Dashboard",
//         "Email Notifications",
//         "5 file uploads (10MB max)",
//         "Basic Reports",
//         "Limited Chatbot Access"
//       ],
//       cta: "Get Started",
//       popular: false
//     },
//     {
//       id: "2",
//       name: "Professional",
//       icon: <FaGem className="text-purple-500 text-xl" />,
//       monthlyPrice: "$25",
//       yearlyPrice: "$20",
//       features: [
//         "Advanced Dashboard",
//         "SMS & Email Alerts",
//         "20 file uploads (50MB max)",
//         "Advanced Reports",
//         "Full Chatbot Access",
//         "Priority Support"
//       ],
//       cta: "Go Professional",
//       popular: true
//     },
//     {
//       id: "3",
//       name: "Enterprise",
//       icon: <FaCrown className="text-amber-500 text-xl" />,
//       monthlyPrice: "$50",
//       yearlyPrice: "$40",
//       features: [
//         "Full Dashboard Access",
//         "All Notifications",
//         "Unlimited files (100MB max)",
//         "Unlimited Reports",
//         "24/7 Chatbot Access",
//         "Dedicated Support",
//         "API Access"
//       ],
//       cta: "Contact Sales",
//       popular: false
//     }
//   ];

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
//       <Sidebar />
      
//       <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
//         <div className="max-w-7xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-12">
//             <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-4">
//               Pricing Plans
//             </h1>
//             <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//               Choose the perfect plan for your legal needs with our flexible pricing options
//             </p>
//           </div>

//           {/* Toggle */}
//           <div className="flex justify-center mb-16">
//             <div className="inline-flex bg-gray-200 dark:bg-gray-700 rounded-full p-1">
//               <button
//                 onClick={() => setPlanType("monthly")}
//                 className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
//                   planType === "monthly"
//                     ? "bg-white dark:bg-gray-800 shadow-md text-purple-600 dark:text-purple-400"
//                     : "text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
//                 }`}
//               >
//                 Monthly Billing
//               </button>
//               <button
//                 onClick={() => setPlanType("yearly")}
//                 className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
//                   planType === "yearly"
//                     ? "bg-white dark:bg-gray-800 shadow-md text-purple-600 dark:text-purple-400"
//                     : "text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
//                 }`}
//               >
//                 Yearly Billing (20% off)
//               </button>
//             </div>
//           </div>

//           {/* Pricing Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {pricingPlans.map((plan) => (
//               <div
//                 key={plan.id}
//                 className={`relative flex flex-col h-full rounded-2xl p-6 border transition-all duration-300 ${
//                   plan.popular
//                     ? "border-purple-500 dark:border-purple-400 bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-gray-800 shadow-lg"
//                     : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-md"
//                 } ${
//                   hoveredCard === plan.id ? "transform scale-[1.02]" : ""
//                 }`}
//                 onMouseEnter={() => setHoveredCard(plan.id)}
//                 onMouseLeave={() => setHoveredCard(null)}
//               >
//                 {plan.popular && (
//                   <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white text-xs font-bold px-4 py-1 rounded-full">
//                     MOST POPULAR
//                   </div>
//                 )}
                
//                 <div className="flex items-center mb-6">
//                   <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
//                     {plan.icon}
//                   </div>
//                   <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
//                     {plan.name}
//                   </h3>
//                 </div>
                
//                 <div className="mb-8">
//                   <span className="text-4xl font-bold text-gray-900 dark:text-white">
//                     {planType === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
//                   </span>
//                   <span className="text-gray-500 dark:text-gray-400">/month</span>
//                   {planType === "yearly" && (
//                     <p className="text-sm text-green-500 mt-1">Save 20% with yearly billing</p>
//                   )}
//                 </div>
                
//                 <ul className="space-y-3 mb-8 flex-1">
//                   {plan.features.map((feature, index) => (
//                     <li key={index} className="flex items-center">
//                       <FiCheck className="text-green-500 mr-2 flex-shrink-0" />
//                       <span className="text-gray-600 dark:text-gray-300">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
                
//                 <div className="mt-auto pt-4">
//                   <button
//                     onClick={() => toast.success(`Selected ${plan.name} plan`)}
//                     className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
//                       plan.popular
//                         ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:from-purple-700 hover:to-blue-600 shadow-lg"
//                         : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
//                     }`}
//                   >
//                     {plan.cta}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* FAQ/Footer */}
//           <div className="mt-16 text-center">
//             <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
//               Need help choosing?
//             </h3>
//             <p className="text-gray-600 dark:text-gray-300 mb-6">
//               Our team is happy to help you select the right plan for your needs.
//             </p>
//             <Link
//               href="/contact"
//               className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
//             >
//               Contact Sales
//               <FaRocket className="ml-2" />
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }











"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { Sidebar } from "@/components/custom/sidebar";
import { FaCrown, FaGem, FaRocket, FaCheck } from "react-icons/fa";
import { FiZap } from "react-icons/fi";
import axios from "axios";

interface SubscriptionPlan {
  id: number;
  plan_name: string;
  price: number;
  credits: number;
  search_engine_credits: number;
  price_id: string;
  plane_name_ui: string;
  test_product: boolean;
  facility: string[];
}

export default function PricingPage() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/client_handler/get_subscriptions_plans`
        );
        
        if (res.data.status === 200) {
          setPlans(res.data.result);
        } else {
          toast.error("Failed to load pricing plans");
        }
      } catch (error) {
        toast.error("Error fetching pricing plans");
        console.error("Fetch plans error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const getPlanIcon = (planName: string) => {
    switch (planName.toLowerCase()) {
      case "premium":
        return <FaGem className="text-purple-500 text-2xl" />;
      case "business":
        return <FaCrown className="text-amber-500 text-2xl" />;
      default:
        return <FiZap className="text-blue-500 text-2xl" />;
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <Sidebar />
        <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Sidebar />
      
      <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-4">
              Premium Plans
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Unlock the full potential of LegalAI with our flexible subscription options
            </p>
          </div>

          {/* Pricing Cards */}
         {/* Pricing Cards */}
<div className="flex justify-center">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
    {plans.map((plan) => (
      <div
        key={plan.id}
        className={`relative flex flex-col h-full rounded-2xl p-8 border-2 transition-all duration-300 ${
          plan.plan_name.includes("premium")
            ? "border-purple-500 dark:border-purple-400 bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-gray-800 shadow-xl"
            : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg"
        } ${
          hoveredCard === plan.id ? "transform scale-[1.02] shadow-2xl" : ""
        }`}
        onMouseEnter={() => setHoveredCard(plan.id)}
        onMouseLeave={() => setHoveredCard(null)}
      >
        {/* Rest of your card content remains the same */}
        {plan.test_product && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full">
            SPECIAL OFFER
          </div>
        )}
        
        <div className="flex items-center mb-6">
          <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 w-14 h-14 rounded-xl flex items-center justify-center mr-4">
            {getPlanIcon(plan.plane_name_ui)}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
              {plan.plane_name_ui}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {plan.plan_name}
            </p>
          </div>
        </div>
        
        <div className="mb-8">
          <span className="text-4xl font-bold text-gray-900 dark:text-white">
            ${plan.price}
          </span>
          <span className="text-gray-500 dark:text-gray-400">/month</span>
          
          <div className="mt-4 bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-300">Contract Credits:</span>
              <span className="font-semibold">{plan.credits}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-300">Search Credits:</span>
              <span className="font-semibold">{plan.search_engine_credits}</span>
            </div>
          </div>
        </div>
        
        <ul className="space-y-3 mb-8 flex-1">
          {plan.facility.map((feature, index) => (
            <li key={index} className="flex items-start">
              <FaCheck className="text-green-500 mt-1 mr-2 flex-shrink-0 text-sm" />
              <span className="text-gray-600 dark:text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className="mt-auto pt-4">
          <button
            onClick={() => toast.success(`Selected ${plan.plane_name_ui} plan`)}
            className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
              plan.plan_name.includes("premium")
                ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:from-purple-700 hover:to-blue-600 shadow-lg hover:shadow-xl"
                : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            Get {plan.plane_name_ui}
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

          {/* Value Proposition */}
          <div className="mt-20 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl p-8 md:p-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                Why Choose LegalAI Premium?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                  <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <FiZap className="text-purple-600 dark:text-purple-400 text-xl" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Unlimited Creativity</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Generate high-quality legal content without restrictions
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                  <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <FaGem className="text-blue-600 dark:text-blue-400 text-xl" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Priority Support</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Get fast responses from our expert support team
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                  <div className="bg-amber-100 dark:bg-amber-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <FaCrown className="text-amber-600 dark:text-amber-400 text-xl" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Advanced Features</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Access exclusive tools for maximum productivity
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ/Footer */}
          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              Have questions about our plans?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Our team is ready to help you choose the perfect plan for your legal practice needs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 transition-all"
            >
              Contact Our Team
              <FaRocket className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}



