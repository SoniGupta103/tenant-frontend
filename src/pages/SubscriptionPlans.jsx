import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircleIcon,
  XCircleIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  RocketLaunchIcon,
  StarIcon
} from '@heroicons/react/24/outline';

export default function SubscriptionPlans() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'yearly'
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Dummy subscription plans data
  const plans = [
    {
      id: 'free',
      name: 'Free',
      icon: StarIcon,
      tagline: 'Get started at no cost',
      monthlyPrice: 0,
      yearlyPrice: 0,
      popular: false,
      features: [
        { name: 'Up to 10 active borrowers', included: true },
        { name: 'Up to 20 loans per month', included: true },
        { name: 'Basic dashboard', included: true },
        { name: 'Community support', included: true },
        { name: 'Standard reports', included: false },
        { name: 'Advanced AI predictions', included: false },
        { name: 'Custom workflows', included: false },
        { name: 'API access', included: false },
        { name: 'Dedicated account manager', included: false }
      ],
      color: 'gray'
    },
    {
      id: 'starter',
      name: 'Starter',
      icon: BuildingOfficeIcon,
      tagline: 'Perfect for small lending teams',
      monthlyPrice: 49,
      yearlyPrice: 470,
      popular: false,
      features: [
        { name: 'Up to 50 active borrowers', included: true },
        { name: 'Up to 100 loans per month', included: true },
        { name: 'Basic analytics dashboard', included: true },
        { name: 'Email support', included: true },
        { name: 'Standard reports', included: true },
        { name: 'Advanced AI predictions', included: false },
        { name: 'Custom workflows', included: false },
        { name: 'API access', included: false },
        { name: 'Dedicated account manager', included: false }
      ],
      color: 'indigo'
    },
    {
      id: 'professional',
      name: 'Professional',
      icon: SparklesIcon,
      tagline: 'Ideal for growing organizations',
      monthlyPrice: 149,
      yearlyPrice: 1430,
      popular: true,
      features: [
        { name: 'Up to 500 active borrowers', included: true },
        { name: 'Unlimited loans', included: true },
        { name: 'Advanced analytics & insights', included: true },
        { name: 'Priority email & chat support', included: true },
        { name: 'Custom branded reports', included: true },
        { name: 'Advanced AI predictions', included: true },
        { name: 'Custom workflows', included: true },
        { name: 'API access', included: false },
        { name: 'Dedicated account manager', included: false }
      ],
      color: 'blue'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: RocketLaunchIcon,
      tagline: 'For large-scale operations',
      monthlyPrice: 399,
      yearlyPrice: 3830,
      popular: false,
      features: [
        { name: 'Unlimited active borrowers', included: true },
        { name: 'Unlimited loans', included: true },
        { name: 'Real-time analytics & forecasting', included: true },
        { name: '24/7 phone & chat support', included: true },
        { name: 'White-label reports', included: true },
        { name: 'Advanced AI predictions', included: true },
        { name: 'Custom workflows', included: true },
        { name: 'Full API access', included: true },
        { name: 'Dedicated account manager', included: true }
      ],
      color: 'purple'
    }
  ];

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId);
    // Simulate plan selection and redirect
    setTimeout(() => {
      navigate('/dashboard');
    }, 800);
  };

  const getPrice = (plan) => {
    const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
    return price === 0 ? 'Free' : price;
  };

  const getSavings = (plan) => {
    const yearlyTotal = plan.monthlyPrice * 12;
    const savings = yearlyTotal - plan.yearlyPrice;
    return Math.round(savings);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-2xl mb-4">
            <StarIcon className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Choose Your Plan
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Select the perfect subscription plan for your lending organization. 
            Scale your operations with confidence.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center bg-white rounded-xl shadow-sm p-1 border border-gray-200">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                Save up to 20%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {plans.map((plan, index) => {
            const PlanIcon = plan.icon;
            const isSelected = selectedPlan === plan.id;
            
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                  plan.popular
                    ? 'border-indigo-600 scale-105 md:scale-110'
                    : 'border-gray-200 hover:border-indigo-300'
                } ${isSelected ? 'ring-4 ring-indigo-200' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      <SparklesIcon className="w-3.5 h-3.5" />
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-${plan.color}-100 flex items-center justify-center`}>
                      <PlanIcon className={`w-6 h-6 text-${plan.color}-600`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                      <p className="text-sm text-gray-500">{plan.tagline}</p>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      {plan.monthlyPrice === 0 ? (
                        <span className="text-5xl font-bold text-gray-900">Free</span>
                      ) : (
                        <>
                          <span className="text-5xl font-bold text-gray-900">
                            ${getPrice(plan)}
                          </span>
                          <span className="text-gray-500">
                            /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                          </span>
                        </>
                      )}
                    </div>
                    {billingCycle === 'yearly' && plan.monthlyPrice > 0 && (
                      <p className="text-sm text-green-600 font-medium mt-2">
                        Save ${getSavings(plan)} per year
                      </p>
                    )}
                    {plan.monthlyPrice === 0 && (
                      <p className="text-sm text-gray-500 font-medium mt-2">
                        No credit card required
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        {feature.included ? (
                          <CheckCircleIcon className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircleIcon className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? 'text-gray-700' : 'text-gray-400'
                          }`}
                        >
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleSelectPlan(plan.id)}
                    disabled={isSelected}
                    className={`w-full py-3 px-5 rounded-xl font-semibold text-sm transition-all transform hover:scale-105 active:scale-95 ${
                      plan.popular
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    } ${isSelected ? 'bg-green-600 text-white' : ''} disabled:opacity-70 disabled:cursor-not-allowed`}
                  >
                    {isSelected ? (
                      <span className="flex items-center justify-center gap-2">
                        <CheckCircleIcon className="w-5 h-5" />
                        Selected - Redirecting...
                      </span>
                    ) : (
                      plan.monthlyPrice === 0 ? 'Start Free' : `Choose ${plan.name}`
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-3xl mx-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              Need a custom solution?
            </h3>
            <p className="text-gray-600 mb-5">
              Our team can create a tailored plan that fits your specific requirements.
              Contact us to discuss enterprise solutions with custom pricing.
            </p>
            <button className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-100 transition-colors">
              Contact Sales Team
            </button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">99.9%</div>
            <div className="text-sm text-gray-600">Uptime Guarantee</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">24/7</div>
            <div className="text-sm text-gray-600">Customer Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">SOC 2</div>
            <div className="text-sm text-gray-600">Certified Security</div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}