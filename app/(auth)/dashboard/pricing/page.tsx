// "use client";

// import { useState, useEffect } from "react";
// import { toast } from "sonner";
// import Link from "next/link";
// import { Sidebar } from "@/components/custom/sidebar";
// import { FaCrown, FaGem, FaRocket, FaCheck } from "react-icons/fa";
// import { FiZap } from "react-icons/fi";
// import axios from "axios";

// interface SubscriptionPlan {
//   id: number;
//   plan_name: string;
//   price: number;
//   credits: number;
//   search_engine_credits: number;
//   price_id: string;
//   plane_name_ui: string;
//   test_product: boolean;
//   facility: string[];
// }

// export default function PricingPage() {
//   const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [hoveredCard, setHoveredCard] = useState<number | null>(null);

//   useEffect(() => {
//     const fetchPlans = async () => {
//       try {
//         const res = await axios.get(
//           `${process.env.NEXT_PUBLIC_API_URL}/client_handler/get_subscriptions_plans`
//         );

//         if (res.data.status === 200) {
//           setPlans(res.data.result);
//           console.log(res.data)
//         } else {
//           // toast.error("Failed to load pricing plans");
//         }
//       } catch (error) {
//         toast.error("Error fetching pricing plans");
//         console.error("Fetch plans error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPlans();
//   }, []);

//   const getPlanIcon = (planName: string) => {
//     switch (planName.toLowerCase()) {
//       case "premium":
//         return <FaGem className="text-purple-500 text-2xl" />;
//       case "business":
//         return <FaCrown className="text-amber-500 text-2xl" />;
//       default:
//         return <FiZap className="text-blue-500 text-2xl" />;
//     }
//   };
//   const handleSubmit = async (price_id: string) => {
//     const token = localStorage.getItem("token");

//     if (token) {
//       try {
//         const response = await axios.post(
//           `${process.env.NEXT_PUBLIC_API_URL}/client_handler/create_checkout_session`,
//           {
//             price_id,
//             // plane_name_ui,
//           },
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );
// console.log(response)
//         if (response.data.status === 200) {
//           window.location.href = response.data.url;
//         } else {
//           toast.error("Cannot proceed with payment");
//         }
//       } catch (error) {
//         toast.error("Error ");
//         console.error("Fetch plans error:", error);
//       }
//     } else {
//       window.location.href = "/auth/login";
//     }
//   };
//   if (loading) {
//     return (
//       <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
//         <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">

//       <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
//         <div className="max-w-7xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-12">
//             <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300 mb-4">
//               Premium Plans
//             </h1>
//             <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//               Unlock the full potential of LegalAI with our flexible subscription options
//             </p>
//           </div>

//           {/* Pricing Cards */}
//          {/* Pricing Cards */}
// <div className="flex justify-center">
//   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
//     {plans.map((plan) => (
//       <div
//         key={plan.id}
//         className={`relative flex flex-col h-full rounded-2xl p-8 border-2 transition-all duration-300 ${
//           plan.plan_name.includes("premium")
//             ? "border-purple-500 dark:border-purple-400 bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-gray-800 shadow-xl"
//             : "border-purple-500 dark:border-purple-400 bg-white dark:bg-gray-800 shadow-lg"
//         } ${
//           hoveredCard === plan.id ? "transform scale-[1.02] shadow-2xl" : ""
//         }`}
//         onMouseEnter={() => setHoveredCard(plan.id)}
//         onMouseLeave={() => setHoveredCard(null)}
//       >

//         <div className="flex items-center mb-6">
//           <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 w-14 h-14 rounded-xl flex items-center justify-center mr-4">
//             {getPlanIcon(plan.plane_name_ui)}
//           </div>
//           <div>
//             <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
//               {plan.plane_name_ui}
//             </h3>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               {plan.plan_name}
//             </p>
//           </div>
//         </div>

//         <div className="mb-8">
//           <span className="text-4xl font-bold text-gray-900 dark:text-white">
//             ${plan.price}
//           </span>
//           <span className="text-gray-500 dark:text-gray-400">/month</span>

//           <div className="mt-4 bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
//             <div className="flex justify-between items-center mb-2">
//               <span className="text-sm text-gray-600 dark:text-gray-300">Contract Credits:</span>
//               <span className="font-semibold">{plan.credits}</span>
//             </div>
//             <div className="flex justify-between items-center">
//               <span className="text-sm text-gray-600 dark:text-gray-300">Search Credits:</span>
//               <span className="font-semibold">{plan.search_engine_credits}</span>
//             </div>
//           </div>
//         </div>

//         <ul className="space-y-3 mb-8 flex-1">
//           {plan.facility.map((feature, index) => (
//             <li key={index} className="flex items-start">
//               <FaCheck className="text-green-500 mt-1 mr-2 flex-shrink-0 text-sm" />
//               <span className="text-gray-600 dark:text-gray-300">{feature}</span>
//             </li>
//           ))}
//         </ul>

//         <div className="mt-auto pt-4">
//           <button                      onClick={() => handleSubmit(plan.price_id)}

//             // onClick={() => toast.success(`Selected ${plan.plane_name_ui} plan`)}
//             className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
//               plan.plan_name.includes("premium")
//                 ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:from-purple-700 hover:to-blue-600 shadow-lg hover:shadow-xl"
//                 : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
//             }`}
//           >
//             Get {plan.plane_name_ui}
//           </button>
//         </div>
//       </div>
//     ))}
//   </div>
// </div>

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
import {
  FaCrown,
  FaGem,
  FaRocket,
  FaCheck,
  FaStar,
  FaFire,
  FaCheckCircle,
  FaTimes,
  FaArrowDown,
} from "react-icons/fa";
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
  const [filteredPlans, setFilteredPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">(
    "monthly"
  );
  const [isYearly, setIsYearly] = useState(false);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/client_handler/get_subscriptions_plans`
        );
        console.log(res, "fetchplanss");
        if (res.data.status === 200) {
          setPlans(res.data.result);
          filterPlansByBilling("monthly", res.data.result);
        } else {
          toast.error("Failed to load pricing plans", {
            position: "top-right",
          });
        }
      } catch (error) {
        toast.error("Error fetching pricing plans", { position: "top-right" });
        console.error("Fetch plans error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const filterPlansByBilling = (
    period: "monthly" | "yearly",
    plansData?: SubscriptionPlan[]
  ) => {
    const data = plansData || plans;
    const filtered = data.filter((plan) =>
      period === "monthly"
        ? plan.plan_name.includes("monthly")
        : plan.plan_name.includes("yearly")
    );
    setFilteredPlans(filtered);
    setBillingPeriod(period);
    setIsYearly(period === "yearly");
  };

  const getPlanIcon = (planName: string) => {
    const name = planName.toLowerCase();
    if (name.includes("premium")) {
      return <FaGem className="text-purple-500 text-2xl" />;
    } else if (name.includes("business")) {
      return <FaCrown className="text-amber-500 text-2xl" />;
    } else {
      return <FiZap className="text-blue-500 text-2xl" />;
    }
  };

  const getPlanBadge = (planName: string) => {
    const name = planName.toLowerCase();
    if (name.includes("premium")) {
      return {
        text: "Most Popular",
        color: "from-purple-500 to-pink-500",
        icon: <FaStar className="inline mr-1" />,
      };
    } else if (name.includes("business")) {
      return {
        text: "Enterprise",
        color: "from-amber-500 to-orange-500",
        icon: <FaFire className="inline mr-1" />,
      };
    }
    return null;
  };

  const calculateYearlySavings = (
    monthlyPrice: number,
    yearlyPrice: number
  ) => {
    const monthlyTotal = monthlyPrice * 12;
    const savings = monthlyTotal - yearlyPrice;
    const percentage = ((savings / monthlyTotal) * 100).toFixed(0);
    return { savings, percentage };
  };

  const handleSubmit = async (price_id: string) => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/client_handler/create_checkout_session`,
          { price_id },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (response.data.status === 200) {
          window.location.href = response.data.url;
        } else {
          toast.error("Cannot proceed with payment", { position: "top-right" });
        }
      } catch (error) {
        toast.error("Error processing payment", { position: "top-right" });
        console.error("Payment error:", error);
      }
    } else {
      window.location.href = "/auth/login";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      </div>
    );
  }

  // Find corresponding monthly plans for savings calculation
  const monthlyPlans = plans.filter((plan) =>
    plan.plan_name.includes("monthly")
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="flex-1 ml-0 md:ml-64 p-6 md:p-10 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm font-medium mb-6">
              <FaStar className="mr-2 text-purple-500" />
              Flexible Pricing for Every Need
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 dark:from-purple-400 dark:via-blue-400 dark:to-purple-400 mb-6 bg-300% animate-gradient">
              Choose Your Plan
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Unlock the full potential of LegalAI with our flexible
              subscription options. Scale your legal workflow with powerful
              features designed for professionals.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-2">
              <span
                className={`text-lg font-medium ${
                  !isYearly
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                Monthly
              </span>
              <button
                onClick={() =>
                  filterPlansByBilling(isYearly ? "monthly" : "yearly")
                }
                className="relative inline-flex h-8 w-16 items-center rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 hover:from-purple-600 hover:to-blue-600"
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-300 ${
                    isYearly ? "translate-x-9" : "translate-x-1"
                  }`}
                />
              </button>
              <div className="flex items-center space-x-2">
                <span
                  className={`text-lg font-medium ${
                    isYearly
                      ? "text-gray-900 dark:text-white"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  Yearly
                </span>
                {isYearly && (
                  <span className="px-2 py-1 text-xs font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full">
                    Save up to 20%
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Enhanced Pricing Cards */}
          <div className="flex justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl">
              {filteredPlans.map((plan) => {
                const badge = getPlanBadge(plan.plane_name_ui);
                const monthlyPlan = monthlyPlans.find(
                  (p) =>
                    p.plane_name_ui.replace("Monthly", "").trim() ===
                    plan.plane_name_ui.replace("Yearly", "").trim()
                );
                const savings =
                  monthlyPlan && isYearly
                    ? calculateYearlySavings(monthlyPlan.price, plan.price)
                    : null;

                return (
                  <div
                    key={plan.id}
                    className={`relative flex flex-col h-full rounded-3xl p-8 border-2 transition-all duration-500 group ${
                      plan.plane_name_ui.includes("Premium")
                        ? "border-purple-500 dark:border-purple-400 bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-purple-900/20 dark:via-gray-800 dark:to-blue-900/20 shadow-2xl"
                        : "border-blue-300 dark:border-blue-600 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 shadow-xl"
                    } ${
                      hoveredCard === plan.id
                        ? "transform scale-[1.02] shadow-3xl"
                        : ""
                    } overflow-hidden`}
                    onMouseEnter={() => setHoveredCard(plan.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {/* Background Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-purple-100 dark:to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Savings Badge for Yearly */}
                    {savings && Number(savings.percentage) > 0 && (
                      <div className="absolute top-0 right-0 overflow-hidden w-24 h-24">
                        <div className="absolute top-3 -right-8 w-32 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs font-bold py-1 text-center shadow-xl transform rotate-45">
                          <div className="flex items-center justify-center space-x-1">
                            <FaArrowDown className="text-[10px]" />
                            <span>Save {savings.percentage}%</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="relative z-10">
                      {/* Plan Header */}
                      <div className="flex items-center mb-8">
                        <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mr-5 shadow-lg">
                          {getPlanIcon(plan.plane_name_ui)}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-3xl font-bold text-gray-800 dark:text-white">
                            {plan.plane_name_ui}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                            {plan.plan_name}
                          </p>
                        </div>
                      </div>

                      {/* Pricing Section */}
                      <div className="mb-8">
                        <div className="flex items-baseline mb-2">
                          <span className="text-5xl font-bold text-gray-900 dark:text-white">
                            ${plan.price}
                          </span>
                          <span className="text-lg text-gray-500 dark:text-gray-400 ml-2">
                            /{isYearly ? "year" : "month"}
                          </span>
                        </div>

                        {/* Effective Monthly Price for Yearly */}
                        {isYearly && (
                          <p className="text-green-600 dark:text-green-400 font-medium">
                            ${(plan.price / 12).toFixed(2)}/month effectively
                          </p>
                        )}

                        {/* Credits Display */}
                        <div className="mt-6 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-5 shadow-inner">
                          <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-200 dark:border-gray-600">
                            <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                              Contract Credits:
                            </span>
                            <span className="font-bold text-lg text-gray-800 dark:text-white">
                              {plan.credits}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                              Search Credits:
                            </span>
                            <span className="font-bold text-lg text-gray-800 dark:text-white">
                              {plan.search_engine_credits}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Features List */}
                      <ul className="space-y-4 mb-8 flex-1">
                        {plan.facility.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-start group/item"
                          >
                            <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0 text-lg group-hover/item:scale-110 transition-transform duration-200" />
                            <span className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA Button */}
                      <div className="mt-auto pt-6">
                        <button
                          onClick={() => handleSubmit(plan.price_id)}
                          className={`w-full py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl ${
                            plan.plane_name_ui.includes("Premium")
                              ? "bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white"
                              : "bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-900 hover:to-gray-800 text-white"
                          }`}
                        >
                          Get {plan.plane_name_ui}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Comparison Section */}
        </div>
      </div>
    </div>
  );
}
