'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PlayfulTemplate() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-50 to-red-100 dark:from-gray-900 dark:via-orange-900/20 dark:to-red-900/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <Link href="/templates" className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
            <ArrowLeft size={20} />
            <span>Back to Templates</span>
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-20 px-4">
        <div className="max-w-4xl mx-auto text-center py-32">
          <div className="text-8xl mb-8">🎉</div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent mb-6">
            Playful Template
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Coming soon! This fun and dynamic template will bring joy and excitement to your photo collections.
          </p>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Full template preview and customization options will be available soon.
          </div>
        </div>
      </div>
    </div>
  );
}