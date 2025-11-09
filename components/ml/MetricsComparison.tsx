'use client';

interface Metric {
  name: string;
  value: number;
  description: string;
  range: [number, number];
  goodThreshold: number;
}

interface MetricsComparisonProps {
  metrics: Metric[];
  title?: string;
}

export default function MetricsComparison({ metrics, title }: MetricsComparisonProps) {
  const getMetricStatus = (value: number, goodThreshold: number, range: [number, number]) => {
    const [min, max] = range;
    const normalizedValue = (value - min) / (max - min);
    const normalizedThreshold = (goodThreshold - min) / (max - min);

    if (normalizedValue >= normalizedThreshold) {
      return { color: 'green', label: 'Excellent', bg: 'bg-green-100', border: 'border-green-400', text: 'text-green-800' };
    } else if (normalizedValue >= normalizedThreshold * 0.7) {
      return { color: 'yellow', label: 'Good', bg: 'bg-yellow-100', border: 'border-yellow-400', text: 'text-yellow-800' };
    } else {
      return { color: 'red', label: 'Needs Improvement', bg: 'bg-red-100', border: 'border-red-400', text: 'text-red-800' };
    }
  };

  const getProgressBarWidth = (value: number, range: [number, number]) => {
    const [min, max] = range;
    const percentage = ((value - min) / (max - min)) * 100;
    return Math.min(100, Math.max(0, percentage));
  };

  return (
    <div className="my-12">
      {title && (
        <h3 className="text-4xl font-black text-black mb-8">{title}</h3>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {metrics.map((metric, index) => {
          const status = getMetricStatus(metric.value, metric.goodThreshold, metric.range);
          const progressWidth = getProgressBarWidth(metric.value, metric.range);

          return (
            <div
              key={index}
              className={`${status.bg} border-2 ${status.border} rounded-2xl p-6 shadow-lg`}
            >
              {/* Metric Name & Value */}
              <div className="flex items-center justify-between mb-4">
                <h4 className={`text-2xl font-black ${status.text}`}>{metric.name}</h4>
                <span className={`text-4xl font-black ${status.text}`}>
                  {metric.value.toFixed(3)}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-4 mb-4 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    status.color === 'green' ? 'bg-green-500' :
                    status.color === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${progressWidth}%` }}
                />
              </div>

              {/* Description */}
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                {metric.description}
              </p>

              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span className="text-lg">
                  {status.color === 'green' ? '✅' : status.color === 'yellow' ? '⚠️' : '❌'}
                </span>
                <span className={`font-bold text-sm ${status.text}`}>
                  {status.label}
                </span>
              </div>

              {/* Range Info */}
              <div className="mt-3 text-xs text-gray-600">
                Range: {metric.range[0].toFixed(2)} - {metric.range[1].toFixed(2)}
                {' | '}
                Target: &gt; {metric.goodThreshold.toFixed(2)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
