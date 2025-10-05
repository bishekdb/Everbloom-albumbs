'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Album, 
  Upload, 
  Palette, 
  Shield, 
  Cloud, 
  Play, 
  Download,
  Search,
  Monitor,
  Camera,
  Video,
  Lock,
  Share2,
  FileImage,
  Filter,
  Layers,
  PrinterIcon
} from 'lucide-react';

const features = [
  {
    icon: Album,
    title: "Personalized Albums",
    description: "Create multiple albums for different events or themes. Name albums and add cover photos to organize your memories perfectly.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Upload,
    title: "Photo & Video Upload",
    description: "Drag-and-drop or file selector upload with support for high-resolution images and videos. Easy and fast uploading experience.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Palette,
    title: "Templates & Themes",
    description: "Pre-designed templates for albums and galleries with customizable colors, fonts, and layouts to match your style.",
    color: "from-green-500 to-teal-500"
  },
  {
    icon: Lock,
    title: "Privacy & Sharing",
    description: "Private albums with password protection and easy sharing via link or social media. Control who sees your memories.",
    color: "from-red-500 to-pink-500"
  },
  {
    icon: Cloud,
    title: "Cloud Storage & Sync",
    description: "Save memories safely in the cloud and access albums on any device. Automatic sync keeps everything up to date.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: Play,
    title: "Interactive Gallery",
    description: "Slideshow and lightbox view for photos and videos with zoom-in, pan, and full-screen options for immersive viewing.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Download,
    title: "Download & Print Options",
    description: "Download albums as PDFs or images, with the option to order printed photo books directly from your albums.",
    color: "from-emerald-500 to-cyan-500"
  },
  {
    icon: Search,
    title: "Search & Filter",
    description: "Search albums by date, tags, or keywords. Use filters like 'recent,' 'favorites,' or 'events' to find memories instantly.",
    color: "from-rose-500 to-pink-500"
  },
  {
    icon: Monitor,
    title: "User-Friendly Interface",
    description: "Intuitive and responsive design for all devices with smooth navigation and easy-to-use controls for everyone.",
    color: "from-violet-500 to-purple-500"
  }
];

const stats = [
  { number: "50K+", label: "Happy Customers" },
  { number: "100K+", label: "Albums Created" },
  { number: "99.9%", label: "Uptime" },
  { number: "24/7", label: "Support" }
];

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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
    <section ref={ref} className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden transition-colors duration-300">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-200 to-pink-200 dark:from-purple-800 dark:to-pink-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-cyan-200 to-blue-200 dark:from-cyan-800 dark:to-blue-800 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-200"></div>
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
            <Layers size={16} />
            Powerful Features
          </div>
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 mb-6 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Complete Album Solution
          </h2>
          <p 
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto font-light leading-relaxed transition-colors duration-300"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            From personalized albums to interactive galleries, we provide everything you need to create, organize, and share your precious memories beautifully.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 transition-all duration-500 border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-600"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                {feature.description}
              </p>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-xl dark:shadow-gray-900/50 border border-gray-100 dark:border-gray-700 transition-colors duration-300"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium transition-colors duration-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}