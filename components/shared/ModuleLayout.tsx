"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Module } from "@/modules/config";

interface ModuleLayoutProps {
  module: Module;
  children?: React.ReactNode;
}

export default function ModuleLayout({ module, children }: ModuleLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="text-2xl text-gray-700 hover:text-gray-900 transition-colors duration-200 flex items-center font-bold"
          >
            <span className="text-3xl mr-2">←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-gray-50 to-white">
        <div
          className={`absolute top-0 right-0 w-96 h-96 bg-linear-to-br ${module.color} rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float`}
        ></div>
        <div
          className={`absolute bottom-0 left-0 w-96 h-96 bg-linear-to-br ${module.color} rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float`}
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className={`inline-block p-8 rounded-3xl bg-linear-to-br ${module.color} mb-8 shadow-2xl`}
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-8xl">{module.icon}</span>
            </motion.div>

            <h1 className="text-6xl sm:text-7xl font-black text-gray-900 mb-6 tracking-tight">
              {module.title}
            </h1>

            <p className="text-2xl sm:text-3xl text-gray-700 mb-12 max-w-4xl leading-relaxed font-medium">
              {module.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16 bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-12">
            What You'll Learn
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {module.topics.map((topic, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <div className="bg-white border-2 border-gray-200 group-hover:border-transparent rounded-2xl p-6 h-full shadow-md group-hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${module.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  ></div>
                  <div className="relative z-10">
                    <div className="flex items-center mb-3">
                      <span
                        className={`text-4xl font-black bg-linear-to-r ${module.color} bg-clip-text text-transparent group-hover:text-white transition-colors duration-300`}
                      >
                        {(idx + 1).toString().padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300">
                      {topic}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Custom Content */}
      {children && (
        <section className="max-w-7xl mx-auto px-6 py-16">{children}</section>
      )}

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`bg-linear-to-br ${module.color} rounded-3xl p-12 text-center shadow-2xl`}
        >
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
            Ready to Start?
          </h2>
          <p className="text-2xl text-white/90 mb-8 font-medium">
            Dive deep into {module.title.toLowerCase()} and master the concepts
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-gray-900 text-2xl font-bold px-10 py-5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Coming Soon 🚀
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <p className="text-xl text-gray-600 font-medium">
            ML Learning Hub - Your path to mastering AI
          </p>
        </div>
      </footer>
    </div>
  );
}
