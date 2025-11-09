'use client';

import { useState } from 'react';

interface InteractiveVisualizationProps {
  type: 'decision-boundary' | 'regression-line' | 'cluster-plot';
  data?: any[];
  adjustableParams?: {
    name: string;
    min: number;
    max: number;
    step: number;
    default: number;
  }[];
}

export default function InteractiveVisualization({
  type,
  data = [],
  adjustableParams = []
}: InteractiveVisualizationProps) {
  const [params, setParams] = useState<Record<string, number>>(
    adjustableParams.reduce((acc, param) => ({
      ...acc,
      [param.name]: param.default
    }), {})
  );

  const handleParamChange = (name: string, value: number) => {
    setParams(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="my-12 bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-300 p-8 shadow-lg">
      <h3 className="text-4xl font-black text-black mb-6">
        🎨 Interactive Visualization
      </h3>

      {/* Adjustable Parameters */}
      {adjustableParams.length > 0 && (
        <div className="mb-8 space-y-4">
          <h4 className="text-2xl font-bold text-gray-800 mb-4">Adjust Parameters:</h4>
          {adjustableParams.map((param, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow">
              <div className="flex items-center justify-between mb-2">
                <label className="font-bold text-lg text-gray-800">{param.name}</label>
                <span className="text-purple-600 font-bold text-xl">
                  {params[param.name].toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={param.min}
                max={param.max}
                step={param.step}
                value={params[param.name]}
                onChange={(e) => handleParamChange(param.name, parseFloat(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-1">
                <span>{param.min}</span>
                <span>{param.max}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Visualization Placeholder */}
      <div className="bg-white rounded-xl border-2 border-gray-300 p-8 min-h-[400px] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-2xl font-bold text-gray-800 mb-2">
            {type === 'decision-boundary' && 'Decision Boundary Visualization'}
            {type === 'regression-line' && 'Regression Line Visualization'}
            {type === 'cluster-plot' && 'Cluster Plot Visualization'}
          </p>
          <p className="text-gray-600">
            Visualization coming soon! This is a placeholder for interactive plots.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Future implementation: Canvas/D3.js/Plotly visualization
          </p>
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
        <p className="text-sm text-gray-700">
          <span className="font-bold">💡 Tip:</span> In the full implementation, this component
          will show interactive visualizations where you can adjust parameters and see real-time
          changes to model behavior.
        </p>
      </div>
    </div>
  );
}
