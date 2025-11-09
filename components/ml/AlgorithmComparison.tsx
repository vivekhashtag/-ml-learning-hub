'use client';

import Link from 'next/link';

interface AlgorithmScore {
  name: string;
  route: string;
  scores: {
    speed: number;          // 1-5 scale
    accuracy: number;
    interpretability: number;
    scalability: number;
  };
  bestFor: string[];
}

interface AlgorithmComparisonProps {
  algorithms: AlgorithmScore[];
}

export default function AlgorithmComparison({ algorithms }: AlgorithmComparisonProps) {
  const renderStars = (score: number) => {
    const fullStars = Math.floor(score);
    const emptyStars = 5 - fullStars;

    return (
      <div className="flex items-center gap-1">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="text-yellow-500 text-xl">★</span>
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300 text-xl">★</span>
        ))}
        <span className="text-sm text-gray-600 ml-2">{score.toFixed(1)}/5</span>
      </div>
    );
  };

  const criteria = [
    { key: 'speed' as const, label: 'Training Speed', icon: '⚡' },
    { key: 'accuracy' as const, label: 'Accuracy', icon: '🎯' },
    { key: 'interpretability' as const, label: 'Interpretability', icon: '🔍' },
    { key: 'scalability' as const, label: 'Scalability', icon: '📊' }
  ];

  return (
    <div className="my-12">
      <h3 className="text-4xl font-black text-black mb-8">
        ⚖️ Algorithm Comparison
      </h3>

      {/* Comparison Table */}
      <div className="overflow-x-auto rounded-xl shadow-lg border-2 border-gray-300">
        <table className="w-full">
          <thead className="bg-linear-to-r from-purple-600 to-pink-600 text-white">
            <tr>
              <th className="px-6 py-4 text-left text-lg font-bold">Algorithm</th>
              {criteria.map((criterion, index) => (
                <th key={index} className="px-6 py-4 text-center text-lg font-bold">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-1">{criterion.icon}</span>
                    <span>{criterion.label}</span>
                  </div>
                </th>
              ))}
              <th className="px-6 py-4 text-left text-lg font-bold">Best For</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {algorithms.map((algo, index) => (
              <tr
                key={index}
                className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                  index % 2 === 0 ? 'bg-gray-50/50' : ''
                }`}
              >
                <td className="px-6 py-4">
                  <Link
                    href={algo.route}
                    className="text-purple-600 hover:text-purple-800 font-bold text-lg hover:underline"
                  >
                    {algo.name}
                  </Link>
                </td>

                {criteria.map((criterion, criterionIndex) => (
                  <td key={criterionIndex} className="px-6 py-4 text-center">
                    {renderStars(algo.scores[criterion.key])}
                  </td>
                ))}

                <td className="px-6 py-4">
                  <ul className="text-sm text-gray-700 space-y-1">
                    {algo.bestFor.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2">
                        <span className="text-green-600 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-6 p-6 bg-blue-50 border-2 border-blue-300 rounded-xl">
        <h4 className="font-bold text-lg mb-3 text-blue-900">📊 Scoring Guide</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div><span className="font-bold">5 stars:</span> Excellent performance</div>
          <div><span className="font-bold">4 stars:</span> Very good</div>
          <div><span className="font-bold">3 stars:</span> Good/Average</div>
          <div><span className="font-bold">2 stars:</span> Below average</div>
          <div><span className="font-bold">1 star:</span> Poor performance</div>
        </div>
      </div>
    </div>
  );
}
