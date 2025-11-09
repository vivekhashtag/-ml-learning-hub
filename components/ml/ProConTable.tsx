'use client';

interface ProConTableProps {
  pros: string[];
  cons: string[];
  title?: string;
}

export default function ProConTable({ pros, cons, title }: ProConTableProps) {
  return (
    <div className="my-12">
      {title && (
        <h3 className="text-4xl font-black text-black mb-8">{title}</h3>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Pros Column */}
        <div className="bg-linear-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-300 p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">✅</span>
            <h4 className="text-3xl font-black text-green-900">Strengths</h4>
          </div>
          <ul className="space-y-4">
            {pros.map((pro, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-green-600 font-bold text-xl mt-1">✓</span>
                <span className="text-gray-800 text-lg leading-relaxed">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cons Column */}
        <div className="bg-linear-to-br from-red-50 to-orange-50 rounded-2xl border-2 border-red-300 p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">⚠️</span>
            <h4 className="text-3xl font-black text-red-900">Weaknesses</h4>
          </div>
          <ul className="space-y-4">
            {cons.map((con, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-red-600 font-bold text-xl mt-1">✗</span>
                <span className="text-gray-800 text-lg leading-relaxed">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
