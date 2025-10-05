'use client';

import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { Eye, ShoppingCart, Star, Heart, Palette, ArrowLeft, Filter, Search, Grid, List, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Footer } from '@/components/footer';

const allTemplates = [
  {
    id: 1,
    title: "Minimalist",
    description: "A clean and modern design for your photos.",
    price: "₹249",
    originalPrice: "₹499",
    image: "/templates/minimalist.png",
    demoUrl: "#",
    rating: 4.9,
    downloads: "2.3k",
    reviews: 142,
    colors: ["bg-gray-100", "bg-white", "bg-slate-50"],
    popular: false,
    category: "Modern",
  },
  {
    id: 2,
    title: "Vibrant",
    description: "A colorful and lively template to showcase your memories.",
    price: "₹249",
    originalPrice: "₹399",
    image: "/templates/vibrant.png",
    demoUrl: "#",
    rating: 4.8,
    downloads: "1.8k",
    reviews: 89,
    colors: ["bg-pink-100", "bg-orange-100", "bg-yellow-100"],
    popular: true,
    category: "Colorful",
  },
  {
    id: 3,
    title: "Elegant",
    description: "A sophisticated and classic design for your special moments.",
    price: "₹499",
    originalPrice: "₹799",
    image: "/templates/elegant.png",
    demoUrl: "#",
    rating: 5.0,
    downloads: "3.1k",
    reviews: 203,
    colors: ["bg-purple-100", "bg-indigo-100", "bg-blue-100"],
    popular: false,
    category: "Classic",
  },
  {
    id: 4,
    title: "Vintage",
    description: "A timeless design with a nostalgic feel.",
    price: "₹399",
    originalPrice: "₹699",
    image: "/templates/vintage.png",
    demoUrl: "#",
    rating: 4.7,
    downloads: "1.2k",
    reviews: 67,
    colors: ["bg-amber-100", "bg-orange-100", "bg-red-100"],
    popular: false,
    category: "Vintage",
  },
  {
    id: 5,
    title: "Nature",
    description: "A fresh and natural design inspired by the outdoors.",
    price: "₹299",
    originalPrice: "₹549",
    image: "/templates/nature.png",
    demoUrl: "#",
    rating: 4.6,
    downloads: "956",
    reviews: 45,
    colors: ["bg-green-100", "bg-emerald-100", "bg-teal-100"],
    popular: true,
    category: "Nature",
  },
  {
    id: 6,
    title: "Wedding",
    description: "A romantic and beautiful design for your wedding memories.",
    price: "₹599",
    originalPrice: "₹999",
    image: "/templates/wedding.png",
    demoUrl: "#",
    rating: 4.9,
    downloads: "2.7k",
    reviews: 178,
    colors: ["bg-pink-100", "bg-rose-100", "bg-red-100"],
    popular: true,
    category: "Wedding",
  }
];

const categories = ["All", "Modern", "Classic", "Vintage", "Nature", "Wedding", "Colorful"];

export default function TemplatesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<typeof allTemplates[0] | null>(null);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const filteredTemplates = allTemplates
    .filter(template => 
      template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(template => selectedCategory === "All" || template.category === selectedCategory)
    .sort((a, b) => {
      switch(sortBy) {
        case "price-low": return parseInt(a.price.slice(1)) - parseInt(b.price.slice(1));
        case "price-high": return parseInt(b.price.slice(1)) - parseInt(a.price.slice(1));
        case "rating": return b.rating - a.rating;
        case "downloads": return parseInt(b.downloads) - parseInt(a.downloads);
        default: return b.popular ? 1 : -1;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <ArrowLeft size={20} />
                <span>Back to Home</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64 bg-white dark:bg-gray-800"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid size={16} />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-12"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Beautiful Templates
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Choose from our collection of stunning templates to create your perfect digital album.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="text-sm"
              >
                {category}
              </Button>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-sm"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="downloads">Most Downloaded</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {filteredTemplates.length} templates found
            </div>
          </div>
        </div>

        {/* Templates Grid/List */}
        <motion.div 
          ref={ref}
          className={`grid gap-6 ${
            viewMode === "grid" 
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "grid-cols-1"
          }`}
        >
          {filteredTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className={`group bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden ${
                viewMode === "list" ? "flex items-center" : ""
              }`}
            >
              {/* Template Image */}
              <div className={`relative overflow-hidden ${
                viewMode === "list" ? "w-48 h-32 flex-shrink-0" : "aspect-[4/3]"
              }`}>
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
                  <Palette size={48} className="text-gray-400 dark:text-gray-500" />
                </div>
                
                {/* Popular Badge */}
                {template.popular && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    Popular
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setPreviewTemplate(template)}
                      className="bg-white/90 hover:bg-white text-gray-900"
                    >
                      <Eye size={16} className="mr-1" />
                      Preview
                    </Button>
                    <Link href={`/templates/${template.title.toLowerCase()}`}>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      >
                        <ShoppingCart size={16} className="mr-1" />
                        Use
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Template Info */}
              <div className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {template.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                      {template.description}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-pink-500">
                    <Heart size={18} />
                  </Button>
                </div>

                {/* Rating and Downloads */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={`${
                            i < Math.floor(template.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {template.rating} ({template.reviews})
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {template.downloads} downloads
                  </div>
                </div>

                {/* Color Palette */}
                <div className="flex items-center space-x-2 mb-4">
                  {template.colors.map((color, i) => (
                    <div key={i} className={`w-4 h-4 rounded-full ${color} border border-gray-200 dark:border-gray-600`} />
                  ))}
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                    {template.category}
                  </span>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {template.price}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      {template.originalPrice}
                    </span>
                  </div>
                  {viewMode === "list" && (
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPreviewTemplate(template)}
                      >
                        <Eye size={16} className="mr-1" />
                        Preview
                      </Button>
                      <Link href={`/templates/${template.title.toLowerCase()}`}>
                        <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                          <ShoppingCart size={16} className="mr-1" />
                          Use Template
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Preview Modal */}
      {previewTemplate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setPreviewTemplate(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {previewTemplate.title} Template
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {previewTemplate.description}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPreviewTemplate(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </Button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Minimalist Template Preview */}
              {previewTemplate.title === "Minimalist" && (
                <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
                  {/* Cover Section */}
                  <div className="relative h-64 flex items-center justify-center overflow-hidden rounded-t-lg">
                    <img 
                      src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                      alt="Wedding couple silhouette"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    
                    {/* Title */}
                    <div className="relative text-center text-white z-10">
                      <h1 className="text-3xl md:text-4xl font-light tracking-wider mb-2">ANNA & LEO</h1>
                      <p className="text-sm md:text-lg font-light tracking-wide opacity-90">Est. 2025</p>
                    </div>
                  </div>
                  
                  {/* Gallery Section */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-800">
                    <h2 className="text-xl font-light text-gray-900 dark:text-white mb-3">Gallery</h2>
                    <div className="grid grid-cols-3 gap-2">
                      {/* Large couple photo */}
                      <div className="col-span-2 row-span-2 rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                          alt="Wedding couple portrait"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Ring photo */}
                      <div className="rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80"
                          alt="Wedding rings"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Venue photo */}
                      <div className="rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80"
                          alt="Wedding venue"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Bottom row - wedding details */}
                      <div className="rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding bouquet"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding table setting"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding shoes"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Our Story Section Preview */}
                  <div className="p-4 bg-white dark:bg-gray-900">
                    <h2 className="text-xl font-light text-gray-900 dark:text-white mb-3">Our Story</h2>
                    <div className="grid grid-cols-3 gap-3 items-center">
                      {/* Portrait preview */}
                      <div className="rounded overflow-hidden aspect-[3/4]">
                        <img 
                          src="https://images.unsplash.com/photo-1594736797933-d0b22d3734d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Bridal portrait"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Story text preview */}
                      <div className="col-span-2 space-y-2">
                        <h3 className="text-lg font-light text-gray-900 dark:text-white">Our Story</h3>
                        <div className="space-y-1">
                          <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
                          <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-4/5"></div>
                          <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
                          <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-5/6"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Thank You Section Preview */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-800">
                    <h2 className="text-xl font-light text-gray-900 dark:text-white mb-3">Thank You</h2>
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      <div className="aspect-square rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding celebration"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-square rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1460978812857-470ed1c77af0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding guests"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-square rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding reception"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-square rounded overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                          alt="Wedding moments"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500 dark:text-gray-400">With all our love, Anna & Leo</p>
                    </div>
                  </div>
                  
                  {/* Footer */}
                  <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 text-center border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-600 dark:text-gray-400 text-xs">Created with Everbloom • Minimalist Template</p>
                  </div>
                </div>
              )}

              {/* Other Template Previews */}
              {previewTemplate.title !== "Minimalist" && (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">🎨</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{previewTemplate.title} Preview</h3>
                  <p className="text-gray-600 dark:text-gray-300">Full preview coming soon!</p>
                </div>
              )}
            </div>

            {/* Template Actions */}
            <div className="flex items-center justify-between pt-4 pb-6 px-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${i < Math.floor(previewTemplate.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    {previewTemplate.rating} ({previewTemplate.reviews} reviews)
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{previewTemplate.price}</div>
                  <div className="text-sm text-gray-500 line-through">{previewTemplate.originalPrice}</div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPreviewTemplate(null)}
                  className="border-gray-300 dark:border-gray-600"
                >
                  Close
                </Button>
                <Link href={`/templates/${previewTemplate.title.toLowerCase()}`}>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    <ShoppingCart size={16} className="mr-2" />
                    Use Template
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <Footer />
    </div>
  );
}