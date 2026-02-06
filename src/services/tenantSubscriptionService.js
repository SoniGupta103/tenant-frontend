import { StarIcon, BuildingOfficeIcon, SparklesIcon, RocketLaunchIcon } from "@heroicons/react/24/outline";
import axios from "axios";

const MASTER_BASE_URL = "http://127.0.0.1:8001/api/v1/adminpanel/subscription/plans/";

// ✅ CANONICAL MOCK DATA (UI-COMPATIBLE)
// ✅ YOUR UI-READY MOCK DATA (UNCHANGED)
const MOCK_PLANS = [
  {
    id: "free",
    name: "Free",
    icon: StarIcon,
    tagline: "Get started at no cost",
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
    features: [
      { name: "Up to 10 active borrowers", included: true },
      { name: "Up to 20 loans per month", included: true },
      { name: "Basic dashboard", included: true },
      { name: "Community support", included: true },
      { name: "Standard reports", included: false },
      { name: "Advanced AI predictions", included: false },
      { name: "Custom workflows", included: false },
      { name: "API access", included: false },
      { name: "Dedicated account manager", included: false },
    ],
    color: "gray",
  },
  {
    id: "starter",
    name: "Starter",
    icon: BuildingOfficeIcon,
    tagline: "Perfect for small lending teams",
    monthlyPrice: 49,
    yearlyPrice: 470,
    popular: false,
    features: [
      { name: "Up to 50 active borrowers", included: true },
      { name: "Up to 100 loans per month", included: true },
      { name: "Basic analytics dashboard", included: true },
      { name: "Email support", included: true },
      { name: "Standard reports", included: true },
      { name: "Advanced AI predictions", included: false },
      { name: "Custom workflows", included: false },
      { name: "API access", included: false },
      { name: "Dedicated account manager", included: false },
    ],
    color: "indigo",
  },
  {
    id: "professional",
    name: "Professional",
    icon: SparklesIcon,
    tagline: "Ideal for growing organizations",
    monthlyPrice: 149,
    yearlyPrice: 1430,
    popular: true,
    features: [
      { name: "Up to 500 active borrowers", included: true },
      { name: "Unlimited loans", included: true },
      { name: "Advanced analytics & insights", included: true },
      { name: "Priority email & chat support", included: true },
      { name: "Custom branded reports", included: true },
      { name: "Advanced AI predictions", included: true },
      { name: "Custom workflows", included: true },
      { name: "API access", included: false },
      { name: "Dedicated account manager", included: false },
    ],
    color: "blue",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: RocketLaunchIcon,
    tagline: "For large-scale operations",
    monthlyPrice: 399,
    yearlyPrice: 3830,
    popular: false,
    features: [
      { name: "Unlimited active borrowers", included: true },
      { name: "Unlimited loans", included: true },
      { name: "Real-time analytics & forecasting", included: true },
      { name: "24/7 phone & chat support", included: true },
      { name: "White-label reports", included: true },
      { name: "Advanced AI predictions", included: true },
      { name: "Custom workflows", included: true },
      { name: "Full API access", included: true },
      { name: "Dedicated account manager", included: true },
    ],
    color: "purple",
  },
];

function mapApiPlansToUI(apiPlans) {
  return apiPlans.map((plan) => ({
    id: plan.uuid,
    name: plan.subscription_name,
    icon: StarIcon,
    tagline: `${plan.subscription_type} Plan`,
    monthlyPrice: Number(plan.subscription_amount),
    yearlyPrice: Number(plan.subscription_amount) * 10,
    popular: plan.subscription_name === "Professional",
    features: [
      { name: `Up to ${plan.no_of_users} users`, included: true },
      { name: `Up to ${plan.no_of_borrowers} borrowers`, included: true },
    ],
    color: "indigo",
  }));
}


const tenantSubscriptionService = {
  async getPlans() {
    try {
      const res = await axios.get(MASTER_BASE_URL, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("access_token")}`,
  },
});


      if (!Array.isArray(res.data) || res.data.length === 0) {
        throw new Error("Invalid subscription response");
      }

      return mapApiPlansToUI(res.data);
    } catch (err) {
      console.warn("⚠ Subscription API failed — using mock data");
      return MOCK_PLANS;
    }
  },
};

export default tenantSubscriptionService;
