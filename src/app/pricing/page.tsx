'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    title: "Basic",
    price: "₹249",
    features: [
      "Access to all basic templates",
      "5GB photo and video storage",
      "Basic customization options",
      "Standard support",
    ],
  },
  {
    title: "Pro",
    price: "₹499",
    features: [
      "Access to all templates, including premium",
      "50GB photo and video storage",
      "Advanced customization options",
      "Priority support",
      "Remove Everbloom branding",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="container py-20">
      <h1 className="text-4xl font-bold text-center mb-4 text-gray-900 dark:text-white transition-colors duration-300">Plans & Pricing</h1>
      <p className="text-muted-foreground dark:text-gray-400 text-center mb-12 transition-colors duration-300">
        Choose the plan that's right for you.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 flex flex-col"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">{plan.title}</h2>
            <p className="text-4xl font-bold mb-6 text-gray-900 dark:text-white transition-colors duration-300">{plan.price}</p>
            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300 transition-colors duration-300">{feature}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="w-full">
              Get Started
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
