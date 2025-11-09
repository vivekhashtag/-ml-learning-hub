'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function MachineLearningPage() {
  const sections = [
    {
      id: 'supervised',
      title: 'Supervised Learning',
      description: 'Learn from labeled data to make predictions. Master regression and classification algorithms.',
      icon: '📊',
      color: 'from-blue-500 via-cyan-500 to-teal-500',
      route: '/modules/machine-learning/supervised',
      topics: ['Regression Algorithms', 'Classification Algorithms'],
      count: '10 algorithms'
    },
    {
      id: 'unsupervised',
      title: 'Unsupervised Learning',
      description: 'Discover patterns in unlabeled data through clustering and dimensionality reduction.',
      icon: '🔍',
      color: 'from-purple-500 via-violet-500 to-fuchsia-500',
      route: '/modules/machine-learning/unsupervised',
      topics: ['Clustering', 'Dimensionality Reduction'],
      count: '8 algorithms'
    },
    {
      id: 'ensemble',
      title: 'Ensemble Methods',
      description: 'Combine multiple models for superior performance. Master bagging, boosting, and advanced techniques.',
      icon: '🎭',
      color: 'from-red-500 via-pink-500 to-rose-500',
      route: '/modules/machine-learning/ensemble',
      topics: ['Bagging', 'Boosting', 'XGBoost', 'LightGBM', 'CatBoost'],
      count: '7 algorithms'
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-white via-purple-50/30 to-pink-50/30">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-bold mb-8 transition-colors"
          >
            ← Back to All Modules
          </Link>

          {/* Title */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-8xl">🤖</span>
            <h1 className="text-7xl md:text-8xl font-black bg-linear-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              Machine Learning
            </h1>
          </div>

          <p className="text-3xl text-gray-700 mb-12 leading-relaxed max-w-4xl">
            Deep dive into <span className="font-bold text-purple-600">25 essential algorithms</span> across
            supervised, unsupervised, and ensemble learning. From fundamentals to advanced techniques.
          </p>

          {/* Key Info Badges */}
          <div className="flex flex-wrap gap-3 mb-16">
            <span className="px-6 py-3 bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-full font-bold text-lg shadow-lg">
              🎯 Beginner to Advanced
            </span>
            <span className="px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-500 text-white rounded-full font-bold text-lg shadow-lg">
              📚 25 Algorithms
            </span>
            <span className="px-6 py-3 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold text-lg shadow-lg">
              💻 Complete Implementations
            </span>
          </div>
        </motion.div>

        {/* Section Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={section.route}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="bg-white rounded-3xl shadow-2xl border-2 border-gray-200 overflow-hidden hover:border-purple-400 transition-all cursor-pointer h-full"
                >
                  {/* Gradient Header */}
                  <div className={`bg-linear-to-r ${section.color} p-8`}>
                    <div className="text-7xl mb-4">{section.icon}</div>
                    <h2 className="text-4xl font-black text-white mb-2">
                      {section.title}
                    </h2>
                    <p className="text-white/90 font-semibold text-lg">
                      {section.count}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                      {section.description}
                    </p>

                    {/* Topics */}
                    <div className="space-y-2 mb-6">
                      {section.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-center gap-2">
                          <span className="text-green-500 font-bold">✓</span>
                          <span className="text-gray-700">{topic}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-6">
                      <span className="text-purple-600 font-bold text-lg flex items-center gap-2">
                        Explore Algorithms →
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* What You'll Learn Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-3xl shadow-2xl border-2 border-purple-300 p-12 mb-16"
        >
          <h2 className="text-5xl font-black text-black mb-8">
            📚 What You'll Master
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl font-bold text-purple-600 mb-4">🎯 Core Skills</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Understand mathematical intuition behind each algorithm</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Implement complete ML pipelines from scratch</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Choose the right algorithm for your problem</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Tune hyperparameters for optimal performance</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-purple-600 mb-4">🚀 Practical Applications</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Real-world case studies from top companies</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Industry-standard evaluation metrics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Model interpretability and debugging techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold mt-1">✓</span>
                  <span>Production-ready code examples</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-5xl font-black text-black mb-6">
            🗺️ Recommended Learning Path
          </h2>
          <p className="text-2xl text-gray-700 mb-8">
            Follow this sequence for optimal learning progression
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xl">
            <span className="px-6 py-3 bg-blue-100 text-blue-800 border-2 border-blue-400 rounded-full font-bold">
              1. Supervised Learning
            </span>
            <span className="text-4xl text-gray-400">→</span>
            <span className="px-6 py-3 bg-purple-100 text-purple-800 border-2 border-purple-400 rounded-full font-bold">
              2. Unsupervised Learning
            </span>
            <span className="text-4xl text-gray-400">→</span>
            <span className="px-6 py-3 bg-pink-100 text-pink-800 border-2 border-pink-400 rounded-full font-bold">
              3. Ensemble Methods
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
