"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { modules } from "@/modules/config";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-orange-50 via-purple-50 to-cyan-50">
        {/* Decorative background shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-linear-to-br from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"></div>
        <div
          className="absolute top-20 right-0 w-96 h-96 bg-linear-to-br from-cyan-200 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-0 left-1/3 w-96 h-96 bg-linear-to-br from-yellow-200 to-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="inline-block mb-8"
            >
              <span className="text-9xl">🚀</span>
            </motion.div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-gray-900 mb-8 tracking-tight">
              Master{" "}
              <span className="bg-linear-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                Machine Learning
              </span>
            </h1>

            <p className="text-2xl sm:text-3xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              Your comprehensive journey through ML, Deep Learning, NLP, Time
              Series, and Reinforcement Learning
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a
                href="#modules"
                className="inline-block bg-linear-to-r from-violet-600 via-fuchsia-500 to-pink-500 text-white text-2xl font-bold px-12 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Start Learning 🎯
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="max-w-7xl mx-auto px-6 py-24 bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-6">
            Learning Modules
          </h2>
          <p className="text-2xl text-gray-600 font-medium">
            Choose your path and start your journey
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="group"
            >
              <Link href={module.route}>
                <div className="relative h-full rounded-3xl overflow-hidden cursor-pointer bg-white border-2 border-gray-200 hover:border-transparent transition-all duration-300 shadow-lg hover:shadow-2xl">
                  {/* Gradient background that appears on hover */}
                  <div className={`absolute inset-0 bg-linear-to-br ${module.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                  <div className="relative p-8 h-full flex flex-col bg-white group-hover:bg-transparent transition-colors duration-500">
                    {/* Large icon at top */}
                    <motion.div
                      className="mb-6 relative"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className={`inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-linear-to-br ${module.color} shadow-xl group-hover:shadow-2xl transition-shadow duration-300`}>
                        <span className="text-6xl">{module.icon}</span>
                      </div>
                      {/* Badge number */}
                      <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gray-900 group-hover:bg-white flex items-center justify-center text-base font-bold text-white group-hover:text-gray-900 shadow-lg transition-colors duration-300">
                        {index + 1}
                      </div>
                    </motion.div>

                    <h3 className="text-3xl font-black text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">
                      {module.title}
                    </h3>

                    <p className="text-lg text-gray-600 group-hover:text-white/90 mb-6 leading-relaxed grow transition-colors duration-300">
                      {module.description}
                    </p>

                    {/* Topics with chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {module.topics.slice(0, 3).map((topic, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-gray-100 group-hover:bg-white/20 border border-gray-300 group-hover:border-white/30 rounded-full text-sm font-medium text-gray-700 group-hover:text-white transition-all duration-300"
                        >
                          {topic}
                        </span>
                      ))}
                      {module.topics.length > 3 && (
                        <span className="px-3 py-1.5 bg-gray-100 group-hover:bg-white/20 border border-gray-300 group-hover:border-white/30 rounded-full text-sm font-medium text-gray-600 group-hover:text-white/80 transition-all duration-300">
                          +{module.topics.length - 3}
                        </span>
                      )}
                    </div>

                    {/* CTA */}
                    <motion.div
                      className="flex items-center text-lg font-bold text-gray-900 group-hover:text-white transition-colors duration-300"
                      whileHover={{ x: 5 }}
                    >
                      <span>Explore Module</span>
                      <motion.span
                        className="ml-2 text-2xl"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <p className="text-xl text-gray-600 font-medium">Built with ❤️ by <span className="font-bold text-gray-900">Vivek Dhandapani</span></p>
        </div>
      </footer>
    </div>
  );
}
