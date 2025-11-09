'use client';

import { motion } from 'framer-motion';

interface UseCaseCardProps {
  industry: string;
  company?: string;
  problem: string;
  solution: string;
  icon: string;
  color?: string;
}

export default function UseCaseCard({
  industry,
  company,
  problem,
  solution,
  icon,
  color = 'from-purple-500 to-pink-500'
}: UseCaseCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden hover:shadow-2xl transition-all"
    >
      {/* Header with Gradient */}
      <div className={`bg-linear-to-r ${color} p-6`}>
        <div className="flex items-center gap-4">
          <span className="text-5xl">{icon}</span>
          <div>
            <h4 className="text-2xl font-black text-white">{industry}</h4>
            {company && (
              <p className="text-white/90 font-semibold text-lg">{company}</p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Problem */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🎯</span>
            <h5 className="font-bold text-lg text-gray-900">Problem</h5>
          </div>
          <p className="text-gray-700 leading-relaxed">{problem}</p>
        </div>

        {/* Solution */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">💡</span>
            <h5 className="font-bold text-lg text-gray-900">Solution</h5>
          </div>
          <p className="text-gray-700 leading-relaxed">{solution}</p>
        </div>
      </div>
    </motion.div>
  );
}
