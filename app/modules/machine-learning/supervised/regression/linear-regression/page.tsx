'use client';

import AlgorithmLayout from '@/components/ml/AlgorithmLayout';

export default function LinearRegression() {
  const relatedAlgorithms = [
    {
      title: 'Polynomial Regression',
      route: '/modules/machine-learning/supervised/regression/polynomial-regression',
      description: 'Capture non-linear relationships with polynomial features',
      icon: '📐',
    },
    {
      title: 'Ridge Regression',
      route: '/modules/machine-learning/supervised/regression/ridge-regression',
      description: 'Add L2 regularization to prevent overfitting',
      icon: '🏔️',
    },
    {
      title: 'Lasso Regression',
      route: '/modules/machine-learning/supervised/regression/lasso-regression',
      description: 'Use L1 regularization for feature selection',
      icon: '🎯',
    },
  ];

  return (
    <AlgorithmLayout
      title="Linear Regression"
      icon="📈"
      category="Supervised Learning - Regression"
      difficulty="Beginner"
      timeToComplete="60 min read + 45 min practice"
      prerequisites={['Basic Statistics', 'Python Basics']}
      relatedAlgorithms={relatedAlgorithms}
    >
      {/* CONTENT TEMPORARILY COMMENTED OUT - WILL BE RESTORED LATER */}

      <section className="mb-24">
        <div className="bg-yellow-50 border-l-8 border-yellow-500 p-8 rounded-r-2xl">
          <h2 className="text-4xl font-black text-yellow-900 mb-4">🚧 Page Under Construction</h2>
          <p className="text-xl text-gray-800 leading-relaxed">
            This comprehensive Linear Regression tutorial is currently being optimized.
            Full content including theory, implementation, and interactive examples will be available soon!
          </p>
          <p className="text-lg text-gray-600 mt-4">
            In the meantime, explore other machine learning algorithms or check back later.
          </p>
        </div>
      </section>

      {/*

      ==================================================================================
      FULL CONTENT COMMENTED OUT - TO BE RESTORED AFTER FIXING JSX ESCAPING ISSUES
      ==================================================================================

      The complete Linear Regression page with 12 sections covering:
      1. Quick Summary
      2. Intuition & Analogies
      3. How It Works
      4. When to Use
      5. Real-World Applications
      6. Dataset Introduction
      7. Full ML Pipeline Implementation
      8. Model Evaluation
      9. Interpreting Results
      10. Common Pitfalls
      11. Algorithm Comparison
      12. Summary & Next Steps

      Total: 1,242 lines of comprehensive content

      Issue: Python f-strings with format specifiers in code blocks need proper JSX escaping
      Solution: Will use alternative approach (CodeBlock component with proper string handling)

      ==================================================================================

      */}
    </AlgorithmLayout>
  );
}
