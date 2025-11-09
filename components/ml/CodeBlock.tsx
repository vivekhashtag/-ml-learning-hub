'use client';

import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: 'python' | 'javascript' | 'bash' | 'sql' | 'text';
  fileName?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
}

export default function CodeBlock({
  code,
  language = 'python',
  fileName,
  showLineNumbers = true,
  highlightLines = []
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  const languageColors = {
    python: 'bg-blue-600',
    javascript: 'bg-yellow-500',
    bash: 'bg-green-600',
    sql: 'bg-orange-600',
    text: 'bg-gray-600'
  };

  return (
    <div className="my-8 rounded-xl overflow-hidden shadow-lg border-2 border-gray-300">
      {/* Header */}
      <div className="bg-gray-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Language Badge */}
          <span className={`${languageColors[language]} text-white px-3 py-1 rounded-md text-xs font-bold uppercase`}>
            {language}
          </span>

          {/* File Name */}
          {fileName && (
            <span className="text-gray-300 text-sm font-mono">{fileName}</span>
          )}
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2"
        >
          {copied ? (
            <>
              ✓ Copied!
            </>
          ) : (
            <>
              📋 Copy
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <div className="bg-gray-900 overflow-x-auto">
        <pre className="p-6">
          <code className="text-gray-100 font-mono text-sm leading-relaxed">
            {lines.map((line, index) => {
              const lineNumber = index + 1;
              const isHighlighted = highlightLines.includes(lineNumber);

              return (
                <div
                  key={index}
                  className={`${
                    isHighlighted ? 'bg-yellow-500/20 border-l-4 border-yellow-500 -ml-6 pl-6 -mr-6 pr-6' : ''
                  }`}
                >
                  {showLineNumbers && (
                    <span className="text-gray-500 select-none mr-4 inline-block w-8 text-right">
                      {lineNumber}
                    </span>
                  )}
                  <span className={isHighlighted ? 'text-yellow-100' : ''}>
                    {line || '\n'}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
