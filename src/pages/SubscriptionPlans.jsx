import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircleIcon,
  SparklesIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

import tenantSubscriptionService from "../services/tenantSubscriptionService";

export default function SubscriptionPlans() {
  const navigate = useNavigate();

  const [billingCycle, setBillingCycle] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  

  useEffect(() => {
    async function loadPlans() {
      const data = await tenantSubscriptionService.getPlans();
      setPlans(data || []);
      setLoading(false);
    }
    loadPlans();
  }, []);

  const normalizedPlans = plans.map((plan) => ({
    id: plan.uuid || plan.id,
    name: plan.subscription_name || plan.name,
    monthlyPrice: Number(plan.subscription_amount ?? plan.monthlyPrice) || 0,
    yearlyPrice:
      (Number(plan.subscription_amount ?? plan.monthlyPrice) || 0) * 10,
    popular: plan.subscription_name === "Professional" || plan.popular || false,
    icon: StarIcon,
    features: plan.features || [
      { name: `Up to ${plan.no_of_users ?? 0} users`, included: true },
      { name: `Up to ${plan.no_of_borrowers ?? 0} borrowers`, included: true },
    ],
  }));

  const openRazorpay = (plan) =>
    new Promise((resolve, reject) => {
      if (!window.Razorpay) return reject();

      const amount =
        billingCycle === "monthly"
          ? plan.monthlyPrice * 100
          : plan.yearlyPrice * 100;

      const rzp = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount,
        currency: "INR",
        name: import.meta.env.VITE_APP_NAME,
        description: `${plan.name} Plan`,
        theme: { color: "#4f46e5" },
        handler: resolve,
        modal: { ondismiss: reject },
      });

      rzp.open();
    });

  const handleSelectPlan = async (planId) => {
    if (paying) return;
    setPaying(true);
    setSelectedPlan(planId);

    const plan = normalizedPlans.find((p) => p.id === planId);

    if (plan.monthlyPrice === 0) {
      localStorage.setItem("tenant_subscription", planId);
      return navigate("/dashboard");
    }

    try {
      const res = await openRazorpay(plan);
      localStorage.setItem("razorpay_payment_id", res.razorpay_payment_id);
      localStorage.setItem("tenant_subscription", planId);
      navigate("/dashboard");
    } catch {
      setPaying(false);
    }
  };

  const price = (p) =>
    billingCycle === "monthly" ? p.monthlyPrice : p.yearlyPrice;

  const savings = (p) => p.monthlyPrice * 12 - p.yearlyPrice;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <SparklesIcon className="w-4 h-4" />
            Flexible Pricing
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">
            Choose the plan that fits your growth
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Simple, transparent pricing. Upgrade or cancel anytime.
          </p>
        </div>

        {/* BILLING TOGGLE */}
        <div className="flex justify-center mb-14">
          <div className="bg-white/70 backdrop-blur border rounded-2xl p-1 shadow-sm flex">
            {["monthly", "yearly"].map((type) => (
              <button
                key={type}
                onClick={() => setBillingCycle(type)}
                className={`px-6 py-2 rounded-xl font-medium transition ${
                  billingCycle === type
                    ? "bg-indigo-600 text-white shadow"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {type === "monthly" ? "Monthly" : "Yearly"}
              </button>
            ))}
          </div>
        </div>

        {/* PLANS */}
        {loading ? (
          <div className="text-center text-gray-500">Loading plans…</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {normalizedPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-8 backdrop-blur bg-white/80 border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  plan.popular
                    ? "border-indigo-600 shadow-indigo-200"
                    : "border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {plan.name}
                </h3>

                <div className="mb-6">
                  {plan.monthlyPrice === 0 ? (
                    <span className="text-5xl font-extrabold">Free</span>
                  ) : (
                    <>
                      <span className="text-5xl font-extrabold text-gray-900">
                        ₹{price(plan)}
                      </span>
                      <span className="text-gray-500">
                        /{billingCycle === "monthly" ? "mo" : "yr"}
                      </span>
                    </>
                  )}
                  {billingCycle === "yearly" && plan.monthlyPrice > 0 && (
                    <p className="text-sm text-green-600 mt-1">
                      Save ₹{savings(plan)} yearly
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex gap-2 text-gray-700">
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                      {f.name}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={paying}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  } disabled:opacity-60`}
                >
                  {paying ? "Processing…" : "Get Started"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   CheckCircleIcon,
//   XCircleIcon,
//   SparklesIcon,
//   BuildingOfficeIcon,
//   RocketLaunchIcon,
//   StarIcon,
// } from "@heroicons/react/24/outline";

// import tenantSubscriptionService from "../services/tenantSubscriptionService";

// export default function SubscriptionPlans() {
//   const navigate = useNavigate();
//   const [billingCycle, setBillingCycle] = useState("monthly"); // 'monthly' or 'yearly'
//   const [selectedPlan, setSelectedPlan] = useState(null);
//   const [plans, setPlans] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [paying, setPaying] = useState(false);

//   useEffect(() => {
//     async function loadPlans() {
//       const data = await tenantSubscriptionService.getPlans();
//       setPlans(data);
//       setLoading(false);
//     }
//     loadPlans();
//   }, []);

//   const normalizedPlans = plans.map((plan) => ({
//     id: plan.uuid || plan.id,
//     name: plan.subscription_name || plan.name,
//     monthlyPrice: Number(plan.subscription_amount ?? plan.monthlyPrice) || 0,
//     yearlyPrice:
//       Number(plan.subscription_amount ?? plan.monthlyPrice) * 10 ||
//       plan.yearlyPrice ||
//       0,
//     popular: plan.subscription_name === "Professional" || plan.popular || false,
//     icon: plan.icon || StarIcon,
//     features: plan.features || [
//       { name: `Up to ${plan.no_of_users ?? 0} users`, included: true },
//       { name: `Up to ${plan.no_of_borrowers ?? 0} borrowers`, included: true },
//     ],
//     color: plan.color || "indigo",
//   }));

//   const openRazorpay = (plan) => {
//   return new Promise((resolve, reject) => {
//     if (!window.Razorpay) {
//       alert("Razorpay SDK not loaded");
//       reject();
//       return;
//     }

//     const amount =
//       billingCycle === "monthly"
//         ? plan.monthlyPrice * 100
//         : plan.yearlyPrice * 100; // Razorpay uses paise

//     const options = {
//       key: "rzp_test_xxxxxxxxxx", // 🔴 YOUR TEST KEY HERE
//       amount: amount,
//       currency: "INR",
//       name: "BRD Subscription",
//       description: `${plan.name} Plan`,
//       image: "https://razorpay.com/favicon.png",

//       handler: function (response) {
//         // 🔥 This fires on successful payment
//         resolve(response);
//       },

//       prefill: {
//         name: "Test User",
//         email: "test@example.com",
//         contact: "9999999999",
//       },

//       theme: {
//         color: "#4f46e5",
//       },

//       modal: {
//         ondismiss: function () {
//           reject();
//         },
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   });
// };

//   const handleSelectPlan = async (planId) => {
//   if (paying) return;

//   setSelectedPlan(planId);
//   setPaying(true);

//   const plan = normalizedPlans.find((p) => p.id === planId);

//   // ✅ FREE PLAN → skip payment
//   if (plan?.monthlyPrice === 0) {
//     localStorage.setItem("tenant_subscription", planId);
//     navigate("/dashboard");
//     return;
//   }

//   try {
//     const paymentResponse = await openRazorpay(plan);

//     console.log("Payment Success:", paymentResponse);

//     // ✅ MOCK SUCCESS (since no backend verification)
//     localStorage.setItem("tenant_subscription", planId);
//     localStorage.setItem(
//       "razorpay_payment_id",
//       paymentResponse.razorpay_payment_id
//     );

//     navigate("/dashboard");
//   } catch (err) {
//     console.error("Payment cancelled or failed", err);
//     setPaying(false);
//   }
// };

//   const getPrice = (plan) => {
//     const price =
//       billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
//     return price === 0 ? "Free" : price;
//   };

//   const getSavings = (plan) => {
//     const yearlyTotal = plan.monthlyPrice * 12;
//     const savings = yearlyTotal - plan.yearlyPrice;
//     return Math.round(savings);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className="text-center mb-12 animate-fade-in">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-2xl mb-4">
//             <StarIcon className="w-8 h-8 text-indigo-600" />
//           </div>
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">
//             Choose Your Plan
//           </h1>
//           <p className="text-lg text-gray-500 max-w-2xl mx-auto">
//             Select the perfect subscription plan for your lending organization.
//             Scale your operations with confidence.
//           </p>
//         </div>

//         {/* Billing Cycle Toggle */}
//         <div className="flex justify-center mb-12">
//           <div className="inline-flex items-center bg-white rounded-xl shadow-sm p-1 border border-gray-200">
//             <button
//               onClick={() => setBillingCycle("monthly")}
//               className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
//                 billingCycle === "monthly"
//                   ? "bg-indigo-600 text-white shadow-sm"
//                   : "text-gray-600 hover:text-gray-900"
//               }`}
//             >
//               Monthly
//             </button>
//             <button
//               onClick={() => setBillingCycle("yearly")}
//               className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
//                 billingCycle === "yearly"
//                   ? "bg-indigo-600 text-white shadow-sm"
//                   : "text-gray-600 hover:text-gray-900"
//               }`}
//             >
//               Yearly
//               <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
//                 Save up to 20%
//               </span>
//             </button>
//           </div>
//         </div>

//         {/* Plans Grid */}
//         {loading ? (
//           <div className="py-20 text-center text-gray-500">
//             Loading subscription plans...
//           </div>
//         ) : normalizedPlans.length === 0 ? (
//           <div className="py-20 text-center text-gray-500">
//             No subscription plans available
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {normalizedPlans.map((plan, index) => {
//               const PlanIcon = plan.icon;
//               const isSelected = selectedPlan === plan.id;

//               return (
//                 <div
//                   key={plan.id}
//                   className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
//                     plan.popular
//                       ? "border-indigo-600 scale-105 md:scale-110"
//                       : "border-gray-200 hover:border-indigo-300"
//                   } ${isSelected ? "ring-4 ring-indigo-200" : ""}`}
//                   style={{ animationDelay: `${index * 100}ms` }}
//                 >
//                   {/* Popular Badge */}
//                   {plan.popular && (
//                     <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
//                       <span className="inline-flex items-center gap-1 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
//                         <SparklesIcon className="w-3.5 h-3.5" />
//                         MOST POPULAR
//                       </span>
//                     </div>
//                   )}

//                   <div className="p-8">
//                     {/* Plan Header */}
//                     <div className="flex items-center gap-3 mb-4">
//                       <div
//                         className={`w-12 h-12 rounded-xl bg-${plan.color}-100 flex items-center justify-center`}
//                       >
//                         <PlanIcon
//                           className={`w-6 h-6 text-${plan.color}-600`}
//                         />
//                       </div>
//                       <div>
//                         <h3 className="text-xl font-bold text-gray-900">
//                           {plan.name}
//                         </h3>
//                         <p className="text-sm text-gray-500">{plan.tagline}</p>
//                       </div>
//                     </div>

//                     {/* Pricing */}
//                     <div className="mb-6">
//                       <div className="flex items-baseline gap-2">
//                         {plan.monthlyPrice === 0 ? (
//                           <span className="text-5xl font-bold text-gray-900">
//                             Free
//                           </span>
//                         ) : (
//                           <>
//                             <span className="text-5xl font-bold text-gray-900">
//                               ${getPrice(plan)}
//                             </span>
//                             <span className="text-gray-500">
//                               /{billingCycle === "monthly" ? "mo" : "yr"}
//                             </span>
//                           </>
//                         )}
//                       </div>
//                       {billingCycle === "yearly" && plan.monthlyPrice > 0 && (
//                         <p className="text-sm text-green-600 font-medium mt-2">
//                           Save ${getSavings(plan)} per year
//                         </p>
//                       )}
//                       {plan.monthlyPrice === 0 && (
//                         <p className="text-sm text-gray-500 font-medium mt-2">
//                           No credit card required
//                         </p>
//                       )}
//                     </div>

//                     {/* Features List */}
//                     <div className="space-y-3 mb-8">
//                       {plan.features.map((feature, idx) => (
//                         <div key={idx} className="flex items-start gap-3">
//                           {feature.included ? (
//                             <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
//                           ) : (
//                             <XCircleIcon className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
//                           )}
//                           <span
//                             className={`text-sm ${
//                               feature.included
//                                 ? "text-gray-700"
//                                 : "text-gray-400"
//                             }`}
//                           >
//                             {feature.name}
//                           </span>
//                         </div>
//                       ))}
//                     </div>

//                     {/* CTA Button */}
//                     <button
//                       onClick={() => handleSelectPlan(plan.id)}
//                       disabled={paying}
//                       className={`w-full py-3 px-5 rounded-xl font-semibold text-sm transition-all transform hover:scale-105 active:scale-95 ${
//                         plan.popular
//                           ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg"
//                           : "bg-gray-100 text-gray-900 hover:bg-gray-200"
//                       } ${paying ? "bg-green-600 text-white" : ""} disabled:opacity-70 disabled:cursor-not-allowed`}
//                     >
//                       {paying ? (
//                         <span className="flex items-center justify-center gap-2">
//                           <CheckCircleIcon className="w-5 h-5" />
//                           Processing Payment...
//                         </span>
//                       ) : plan.monthlyPrice === 0 ? (
//                         "Start Free"
//                       ) : (
//                         `Choose ${plan.name}`
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* Additional Info */}
//         <div className="text-center">
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-3xl mx-auto">
//             <h3 className="text-lg font-bold text-gray-900 mb-3">
//               Need a custom solution?
//             </h3>
//             <p className="text-gray-600 mb-5">
//               Our team can create a tailored plan that fits your specific
//               requirements. Contact us to discuss enterprise solutions with
//               custom pricing.
//             </p>
//             <button className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-100 transition-colors">
//               Contact Sales Team
//             </button>
//           </div>
//         </div>

//         {/* Trust Indicators */}
//         <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
//           <div className="text-center">
//             <div className="text-3xl font-bold text-indigo-600 mb-2">99.9%</div>
//             <div className="text-sm text-gray-600">Uptime Guarantee</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold text-indigo-600 mb-2">24/7</div>
//             <div className="text-sm text-gray-600">Customer Support</div>
//           </div>
//           <div className="text-center">
//             <div className="text-3xl font-bold text-indigo-600 mb-2">SOC 2</div>
//             <div className="text-sm text-gray-600">Certified Security</div>
//           </div>
//         </div>
//       </div>

//       {/* Animations */}
//       <style>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fade-in {
//           animation: fade-in 0.6s ease-out forwards;
//         }
//       `}</style>
//     </div>
//   );
// }
