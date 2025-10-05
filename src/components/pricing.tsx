'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Check, X, Star, Crown, Zap, Users, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    originalPrice: null,
    description: "Perfect for trying out Everbloom Album",
    icon: Users,
    color: "from-gray-500 to-gray-600",
    popular: false,
    features: [
      { name: "1 Album Website", included: true },
      { name: "5 Template Options", included: true },
      { name: "100 MB Storage", included: true },
      { name: "Mobile Responsive", included: true },
      { name: "Basic Customization", included: true },
      { name: "Everbloom Branding", included: true },
      { name: "Custom Domain", included: false },
      { name: "Priority Support", included: false },
      { name: "Advanced Analytics", included: false },
      { name: "Password Protection", included: false }
    ]
  },
  {
    name: "Professional",
    price: "₹499",
    originalPrice: "₹999",
    description: "Best for photographers and small businesses",
    icon: Zap,
    color: "from-purple-500 to-pink-500",
    popular: true,
    features: [
      { name: "5 Album Websites", included: true },
      { name: "20+ Premium Templates", included: true },
      { name: "5 GB Storage", included: true },
      { name: "Mobile Responsive", included: true },
      { name: "Full Customization", included: true },
      { name: "Remove Branding", included: true },
      { name: "Custom Domain", included: true },
      { name: "Email Support", included: true },
      { name: "Basic Analytics", included: true },
      { name: "Password Protection", included: false }
    ]
  },
  {
    name: "Enterprise",
    price: "₹999",
    originalPrice: "₹1999",
    description: "For agencies and large-scale operations",
    icon: Crown,
    color: "from-yellow-500 to-orange-500",
    popular: false,
    features: [
      { name: "Unlimited Albums", included: true },
      { name: "50+ Premium Templates", included: true },
      { name: "50 GB Storage", included: true },
      { name: "Mobile Responsive", included: true },
      { name: "Advanced Customization", included: true },
      { name: "White Label Solution", included: true },
      { name: "Custom Domain", included: true },
      { name: "Priority Support", included: true },
      { name: "Advanced Analytics", included: true },
      { name: "Password Protection", included: true }
    ]
  }
];

const faqs = [
  {
    question: "Can I upgrade or downgrade my plan anytime?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any billing differences."
  },
  {
    question: "Is there a free trial for paid plans?",
    answer: "Yes, we offer a 14-day free trial for all paid plans. No credit card required to start your trial."
  },
  {
    question: "What happens if I exceed my storage limit?",
    answer: "We'll notify you when you're approaching your limit. You can upgrade your plan or purchase additional storage as needed."
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied, we'll refund your payment in full."
  }
];

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="pricing" ref={ref} className="py-24 bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-gray-800 relative overflow-hidden transition-colors duration-300">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-40 left-20 w-32 h-32 bg-gradient-to-r from-cyan-200 to-blue-200 dark:from-cyan-800 dark:to-blue-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-200"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-700 dark:text-purple-300 text-sm font-medium mb-4 transition-colors duration-300">
            <IndianRupee size={16} />
            Simple, Transparent Pricing
          </div>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 mb-6 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Choose Your Plan
          </h2>
          <p 
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto mb-10 font-light leading-relaxed transition-colors duration-300"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white dark:bg-gray-800 rounded-full p-1 shadow-lg dark:shadow-gray-900/50 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 relative ${
                billingCycle === 'yearly'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 transition-all duration-500 border-2 ${
                plan.popular 
                  ? 'border-purple-300 dark:border-purple-600 ring-4 ring-purple-100 dark:ring-purple-900/30 scale-105' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-600'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                    <Star size={16} />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${plan.color} mb-6`}>
                <plan.icon className="h-8 w-8 text-white" />
              </div>

              {/* Plan Details */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">{plan.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 transition-colors duration-300">{plan.description}</p>

              {/* Pricing */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{plan.price}</span>
                  {plan.originalPrice && (
                    <span className="text-lg text-gray-500 dark:text-gray-400 line-through transition-colors duration-300">{plan.originalPrice}</span>
                  )}
                  {plan.price !== "Free" && (
                    <span className="text-gray-600 dark:text-gray-400 transition-colors duration-300">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                  )}
                </div>
                {billingCycle === 'yearly' && plan.price !== "Free" && (
                  <div className="text-sm text-green-600 font-medium">
                    Save 20% with yearly billing
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check size={18} className="text-green-500 flex-shrink-0" />
                    ) : (
                      <X size={18} className="text-gray-400 flex-shrink-0" />
                    )}
                    <span className={`${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                className={`w-full py-3 font-semibold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 dark:hover:from-purple-900/30 dark:hover:to-pink-900/30'
                }`}
              >
                {plan.price === "Free" ? "Get Started Free" : "Start Free Trial"}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12 transition-colors duration-300">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:border-purple-200 dark:hover:border-purple-600 transition-colors duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300"
                >
                  <span className="font-semibold text-gray-900 dark:text-white transition-colors duration-300">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg className="w-5 h-5 text-gray-500 dark:text-gray-400 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? 'auto' : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6 text-gray-600 dark:text-gray-300 transition-colors duration-300">
                    {faq.answer}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}