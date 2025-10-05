'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Heart, Share2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MinimalistTemplate() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/templates" className="flex items-center space-x-2 hover:text-gray-300 transition-colors">
            <ArrowLeft size={20} />
            <span className="hidden sm:inline">Back to Templates</span>
            <span className="sm:hidden">Back</span>
          </Link>
          
          <div className="flex items-center space-x-1">
            <span className="text-xs sm:text-sm font-light">© From Everbloom</span>
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-white rounded-full ml-2"></div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 p-1 sm:p-2">
              <Heart size={14} className="sm:w-4 sm:h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 p-1 sm:p-2">
              <Share2 size={14} className="sm:w-4 sm:h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-gray-300 p-1 sm:p-2">
              <Download size={14} className="sm:w-4 sm:h-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Cover Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
            alt="Wedding couple silhouette"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative text-center text-white z-10"
        >
          <h1 className="text-6xl md:text-8xl font-light tracking-wider mb-4">
            ANNA & LEO
          </h1>
          <p className="text-xl md:text-2xl font-light tracking-wide opacity-90">
            Est. 2025
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <div className="w-px h-16 bg-white/50 mx-auto mb-2"></div>
          <div className="text-sm tracking-wider">SCROLL</div>
        </motion.div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-8 text-left">
              Gallery
            </h2>
          </motion.div>

          {/* Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2 sm:gap-4">
            {/* Large photo - couple portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-2 row-span-2"
            >
              <div className="aspect-[4/3] lg:aspect-[4/3] rounded-lg overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                  alt="Wedding couple portrait"
                  className="w-full h-full object-cover"
                />
                
                {/* Photo overlay text */}
                <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                  Anna & Leo • June 15, 2025
                </div>
              </div>
            </motion.div>

            {/* Ring photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="aspect-square"
            >
              <div className="w-full h-full rounded-lg overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80"
                  alt="Wedding rings"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Venue photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-square"
            >
              <div className="w-full h-full rounded-lg overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80"
                  alt="Wedding venue"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Bottom row - 4 smaller photos */}
            {[1, 2, 3, 4].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="aspect-square"
              >
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-lg flex items-center justify-center">
                  {/* Real wedding detail images */}
                  {index === 0 && (
                    <img 
                      src="https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      alt="Wedding bouquet"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  )}
                  {index === 1 && (
                    <img 
                      src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      alt="Wedding table setting"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  )}
                  {index === 2 && (
                    <img 
                      src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      alt="Wedding shoes"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  )}
                  {index === 3 && (
                    <img 
                      src="https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      alt="Wedding cake"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-12 text-left">
              Our Story
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Portrait photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-[3/4] rounded-lg overflow-hidden relative shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1594736797933-d0b22d3734d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Bridal portrait"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80";
                  }}
                />
                
                {/* Photo caption */}
                <div className="absolute bottom-3 left-3 bg-black/60 text-white text-sm px-3 py-1 rounded-md backdrop-blur-sm">
                  Anna • Bridal Portrait
                </div>
                
                {/* Decorative border */}
                <div className="absolute inset-0 border-2 border-white/20 rounded-lg pointer-events-none"></div>
              </div>
            </motion.div>

            {/* Story text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <h3 className="text-3xl font-light text-gray-900 dark:text-white mb-8">
                Our Story
              </h3>
              <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                <p>
                  In the quiet corners of the world, our two hearts found each other. From distant places, our two paths converged under the ancient oaks, a moment etched in time, a beginning.
                </p>
                <p>
                  Through seasons of laughter and dreams shared, we discovered that love isn't just a feeling—it's a promise to walk together through every chapter that life writes for us.
                </p>
                <p>
                  Today, we begin our greatest adventure as we pledge our hearts and souls to one another, surrounded by the people who have supported our journey from the very beginning.
                </p>
                <p className="italic border-l-4 border-gray-300 dark:border-gray-600 pl-4 text-gray-500 dark:text-gray-400">
                  "Two souls with but a single thought, two hearts that beat as one."
                </p>
              </div>
              
              {/* Wedding details */}
              <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="text-xl font-light text-gray-900 dark:text-white mb-4">Wedding Details</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                  <div>
                    <span className="font-medium">Date:</span> June 15, 2025
                  </div>
                  <div>
                    <span className="font-medium">Location:</span> Hillside Chapel
                  </div>
                  <div>
                    <span className="font-medium">Reception:</span> Garden Terrace
                  </div>
                  <div>
                    <span className="font-medium">Photography:</span> Emma & Co.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Thank You Section */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-8">
              Thank You
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
              We are overwhelmed with gratitude for all the love, support, and joy you've brought to our special day. 
              Your presence made our wedding celebration complete and unforgettable.
            </p>
            
            {/* Image collage */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="aspect-square rounded-lg overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Wedding celebration"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="aspect-square rounded-lg overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1460978812857-470ed1c77af0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Wedding guests"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="aspect-square rounded-lg overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Wedding reception"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="aspect-square rounded-lg overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Wedding moments"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
            
            <div className="text-center">
              <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">
                With all our love,
              </p>
              <p className="text-2xl font-light text-gray-900 dark:text-white tracking-wider">
                Anna & Leo
              </p>
              <div className="w-24 h-px bg-gray-300 dark:bg-gray-600 mx-auto mt-6"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-light text-gray-900 dark:text-white mb-6">
              Stay Connected
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-600 dark:text-gray-300">
              <div className="flex items-center space-x-2">
                <span className="text-sm">📧</span>
                <span>anna.leo.wedding@email.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">📱</span>
                <span>@AnnaAndLeo2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm">📍</span>
                <span>New York, NY</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Created with Everbloom • Minimalist Template
          </p>
        </div>
      </footer>
    </div>
  );
}