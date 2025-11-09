'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import NavigationBreadcrumb from './NavigationBreadcrumb';

interface RelatedAlgorithm {
  title: string;
  route: string;
  description: string;
  icon: string;
}

interface AlgorithmLayoutProps {
  title: string;
  icon: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  timeToComplete: string;
  prerequisites?: string[];
  relatedAlgorithms?: RelatedAlgorithm[];
  children: React.ReactNode;
}

export default function AlgorithmLayout({
  title,
  icon,
  category,
  difficulty,
  timeToComplete,
  prerequisites = [],
  relatedAlgorithms = [],
  children
}: AlgorithmLayoutProps) {
  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-800 border-green-300',
    Intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Advanced: 'bg-red-100 text-red-800 border-red-300'
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-white via-purple-50/30 to-pink-50/30">
      {/* Navigation Breadcrumb */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <NavigationBreadcrumb />
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon and Title */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-7xl">{icon}</span>
            <h1 className="text-6xl md:text-7xl font-black text-black">
              {title}
            </h1>
          </div>

          {/* Category */}
          <p className="text-xl text-gray-600 mb-8">{category}</p>

          {/* Metadata Badges */}
          <div className="flex flex-wrap gap-3 mb-12">
            {/* Difficulty Badge */}
            <span className={`px-4 py-2 rounded-full font-bold text-sm border-2 ${difficultyColors[difficulty]}`}>
              {difficulty}
            </span>

            {/* Time Badge */}
            <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-800 border-2 border-blue-300 font-bold text-sm">
              ⏱️ {timeToComplete}
            </span>

            {/* Prerequisites */}
            {prerequisites.length > 0 && (
              <span className="px-4 py-2 rounded-full bg-purple-100 text-purple-800 border-2 border-purple-300 font-bold text-sm">
                📚 Prerequisites: {prerequisites.join(', ')}
              </span>
            )}
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {children}
        </motion.div>

        {/* Related Algorithms Section */}
        {relatedAlgorithms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-24 pt-12 border-t-2 border-gray-200"
          >
            <h2 className="text-5xl font-black text-black mb-8">
              🔗 Related Algorithms
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedAlgorithms.map((algo, index) => (
                <Link key={index} href={algo.route}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-200 hover:border-purple-400 transition-all cursor-pointer"
                  >
                    <div className="text-4xl mb-3">{algo.icon}</div>
                    <h3 className="text-2xl font-bold text-black mb-2">
                      {algo.title}
                    </h3>
                    <p className="text-gray-600">{algo.description}</p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* Back to Top */}
        <div className="mt-16 text-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-8 py-4 bg-linear-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full text-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            ⬆️ Back to Top
          </button>
        </div>
      </div>
    </div>
  );
}
