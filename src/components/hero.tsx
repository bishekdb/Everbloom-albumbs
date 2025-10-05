'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, Camera, Heart } from 'lucide-react';

export function Hero() {
  const floatingIcons = [
    { Icon: Sparkles, delay: 0, x: -20, y: -30 },
    { Icon: Camera, delay: 0.5, x: 30, y: -40 },
    { Icon: Heart, delay: 1, x: -40, y: 20 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-indigo-900/20 transition-colors duration-500">
      {/* Animated background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-300 to-pink-300 dark:from-purple-500/30 dark:to-pink-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-300 to-blue-300 dark:from-cyan-500/30 dark:to-blue-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-30 animate-pulse [animation-delay:200ms]"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-pink-300 to-rose-300 dark:from-pink-500/30 dark:to-rose-500/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-30 animate-pulse [animation-delay:400ms]"></div>
      </div>
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          maskImage: 'radial-gradient(ellipse at center, transparent 20%, black)'
        }}
      ></div>
      
      {/* Floating icons */}
      {floatingIcons.map(({ Icon, delay, x, y }, index) => (
        <motion.div
          key={index}
          className="absolute text-purple-400/30 dark:text-purple-300/40"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.3, 0.6, 0.3], 
            scale: [1, 1.2, 1],
            x: [x, x + 10, x],
            y: [y, y - 10, y]
          }}
          transition={{ 
            duration: 4,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ 
            left: `${50 + x}%`, 
            top: `${50 + y}%`,
          }}
        >
          <Icon size={32} />
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm rounded-full border border-white/30 dark:border-gray-600/30 text-purple-700 dark:text-purple-300 text-sm font-medium">
            <Sparkles size={16} />
            Transform your memories into stunning websites
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.2,
            type: "spring",
            stiffness: 100,
            damping: 15
          }}
          className="font-heading text-6xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight"
        >
          <motion.span 
            className="gradient-text block"
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Everbloom
          </motion.span>
          <motion.span 
            className="text-gray-800 dark:text-gray-200 block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Album
          </motion.span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="hero-subtitle mb-10 max-w-4xl mx-auto"
        >
          Create breathtaking album websites in minutes with our{' '}
          <motion.span 
            className="text-purple-600 dark:text-purple-400 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            stunning templates
          </motion.span>
          . Share your precious moments in style.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Link href="/templates">
              <button className="btn-gradient px-8 py-4 text-lg font-semibold rounded-2xl relative overflow-hidden group flex items-center justify-center min-w-[200px] h-[60px]">
                Get Started Free
                <motion.div
                  animate={{ rotate: [0, 15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="ml-3" size={20} />
                </motion.div>
              </button>
            </Link>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Link href="/templates">
              <button className="border-2 border-purple-300 dark:border-purple-500 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-900/30 hover:border-purple-400 dark:hover:border-purple-400 px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300 rounded-2xl bg-white/90 dark:bg-gray-800/40 flex items-center justify-center min-w-[200px] h-[60px]">
                View Templates
                <Camera className="ml-3" size={20} />
              </button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 flex justify-center items-center gap-8 text-sm text-gray-500 dark:text-gray-400"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            No coding required
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            Ready in minutes
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            Mobile responsive
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-purple-300 dark:border-purple-500 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-purple-400 dark:bg-purple-300 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
