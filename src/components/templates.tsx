'use client';

import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Eye, ShoppingCart, Star, Heart, Palette } from 'lucide-react';

const templates = [
  {
    title: "Minimalist",
    description: "A clean and modern design for your photos.",
    price: "₹249",
    originalPrice: "₹499",
    image: "/templates/minimalist.png",
    demoUrl: "#",
    rating: 4.9,
    downloads: "2.3k",
    colors: ["bg-gray-100", "bg-white", "bg-slate-50"],
    popular: false,
  },
  {
    title: "Vibrant",
    description: "A colorful and lively template to showcase your memories.",
    price: "₹249",
    originalPrice: "₹399",
    image: "/templates/vibrant.png",
    demoUrl: "#",
    rating: 4.8,
    downloads: "1.8k",
    colors: ["bg-pink-100", "bg-orange-100", "bg-yellow-100"],
    popular: true,
  },
  {
    title: "Elegant",
    description: "A sophisticated and classic design for your special moments.",
    price: "₹499",
    originalPrice: "₹799",
    image: "/templates/elegant.png",
    demoUrl: "#",
    rating: 5.0,
    downloads: "3.1k",
    colors: ["bg-purple-100", "bg-indigo-100", "bg-blue-100"],
    popular: false,
  },
  {
    title: "Playful",
    description: "A fun and creative template for your adventures.",
    price: "₹249",
    originalPrice: "₹449",
    image: "/templates/playful.png",
    demoUrl: "#",
    rating: 4.7,
    downloads: "1.5k",
    colors: ["bg-green-100", "bg-teal-100", "bg-cyan-100"],
    popular: false,
  },
];

export function Templates() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="templates" ref={ref} className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-700 dark:text-purple-300 text-sm font-medium mb-4 transition-colors duration-300">
            <Palette size={16} />
            Premium Templates
          </div>
                    <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 mb-6 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Choose Your Template
          </h2>
          <p 
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto font-light leading-relaxed transition-colors duration-300"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Handcrafted templates designed to make your memories shine. Each template is fully customizable and mobile-responsive.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {templates.map((template, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 transition-all duration-500 border border-gray-100 dark:border-gray-700"
            >
              {/* Popular badge */}
              {template.popular && (
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  POPULAR
                </div>
              )}

              {/* Heart icon */}
              <div className="absolute top-4 right-4 z-10">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white dark:hover:bg-gray-700 transition-colors duration-300"
                >
                  <Heart size={16} className="text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors duration-300" />
                </motion.button>
              </div>

              {/* Image container */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800">
                <motion.div
                  animate={{
                    scale: hoveredCard === index ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full relative"
                >
                  {/* Website mockup design based on template type */}
                  {template.title === "Minimalist" && (
                    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-white flex flex-col p-4">
                      <div className="bg-white rounded shadow-sm p-3 mb-2">
                        <div className="h-2 bg-gray-200 rounded mb-1"></div>
                        <div className="h-1 bg-gray-100 rounded w-3/4"></div>
                      </div>
                      <div className="flex-1 bg-white rounded shadow-sm p-3">
                        <div className="grid grid-cols-3 gap-2 h-full">
                          <div className="bg-gray-100 rounded"></div>
                          <div className="bg-gray-100 rounded"></div>
                          <div className="bg-gray-100 rounded"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {template.title === "Vibrant" && (
                    <div className="w-full h-full bg-gradient-to-br from-pink-100 via-orange-100 to-yellow-100 flex flex-col p-4">
                      <div className="bg-gradient-to-r from-pink-200 to-orange-200 rounded shadow-sm p-3 mb-2">
                        <div className="h-2 bg-white/70 rounded mb-1"></div>
                        <div className="h-1 bg-white/50 rounded w-3/4"></div>
                      </div>
                      <div className="flex-1 bg-gradient-to-br from-orange-200 to-yellow-200 rounded shadow-sm p-3">
                        <div className="grid grid-cols-2 gap-2 h-full">
                          <div className="bg-pink-200/70 rounded"></div>
                          <div className="bg-yellow-200/70 rounded"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {template.title === "Elegant" && (
                    <div className="w-full h-full bg-gradient-to-br from-purple-100 via-indigo-100 to-blue-100 flex flex-col p-4">
                      <div className="bg-gradient-to-r from-purple-200 to-indigo-200 rounded shadow-lg p-3 mb-2">
                        <div className="h-2 bg-white/80 rounded mb-1"></div>
                        <div className="h-1 bg-white/60 rounded w-2/3"></div>
                      </div>
                      <div className="flex-1 bg-gradient-to-br from-indigo-200 to-blue-200 rounded shadow-lg p-3">
                        <div className="h-full bg-white/30 rounded border border-white/50"></div>
                      </div>
                    </div>
                  )}
                  
                  {template.title === "Playful" && (
                    <div className="w-full h-full bg-gradient-to-br from-green-100 via-teal-100 to-cyan-100 flex flex-col p-4">
                      <div className="bg-gradient-to-r from-green-200 to-teal-200 rounded shadow-sm p-3 mb-2">
                        <div className="h-2 bg-white/70 rounded mb-1"></div>
                        <div className="h-1 bg-white/50 rounded w-1/2"></div>
                      </div>
                      <div className="flex-1 bg-gradient-to-br from-teal-200 to-cyan-200 rounded shadow-sm p-3">
                        <div className="grid grid-cols-4 gap-1 h-full">
                          <div className="bg-green-200/70 rounded"></div>
                          <div className="bg-teal-200/70 rounded"></div>
                          <div className="bg-cyan-200/70 rounded"></div>
                          <div className="bg-blue-200/70 rounded"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
                
                {/* Overlay on hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === index ? 1 : 0 }}
                  className="absolute inset-0 bg-black/20 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: hoveredCard === index ? 1 : 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex gap-2"
                  >
                    <Button size="sm" variant="secondary" className="backdrop-blur-sm">
                      <Eye size={16} className="mr-1" />
                      Preview
                    </Button>
                  </motion.div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Rating and downloads */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">{template.rating}</span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">{template.downloads} downloads</div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">{template.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed transition-colors duration-300">
                  {template.description}
                </p>

                {/* Color palette */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">Colors:</span>
                  <div className="flex gap-1">
                    {template.colors.map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className={`w-4 h-4 rounded-full border border-gray-200 dark:border-gray-600 ${color}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Price and actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{template.price}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through transition-colors duration-300">{template.originalPrice}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <Link href={template.demoUrl} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full group-hover:border-purple-300 dark:group-hover:border-purple-600 transition-colors duration-300 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                      <Eye size={16} className="mr-1" />
                      Demo
                    </Button>
                  </Link>
                  <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    <ShoppingCart size={16} className="mr-1" />
                    Buy
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-8"
          >
            <Link href="/templates">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 border-0"
              >
                View More Templates
              </Button>
            </Link>
          </motion.div>

          {/* Custom Design Section */}
          <p className="text-gray-600 dark:text-gray-300 mb-6 transition-colors duration-300">Can't find the perfect template? We create custom designs too!</p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 border-0"
          >
            Request Custom Design
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
