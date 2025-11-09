export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  route: string;
  topics: string[];
}

// Central registry for all learning modules - Add new modules here!
export const modules: Module[] = [
  {
    id: 'intro-to-ml',
    title: 'Introduction to ML',
    description: 'Start here! Understand what machine learning is, how it works, and the complete ML pipeline from data to deployment.',
    icon: '🎯',
    color: 'from-yellow-400 via-orange-500 to-red-500',
    route: '/modules/intro-to-ml',
    topics: ['What is ML?', 'ML vs Programming', 'Types of ML', 'The ML Pipeline', 'Real-World Applications']
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    description: 'Master the fundamentals of ML algorithms, supervised and unsupervised learning, and practical applications.',
    icon: '🤖',
    color: 'from-violet-600 via-fuchsia-500 to-pink-500',
    route: '/modules/machine-learning',
    topics: ['Linear Regression', 'Classification', 'Decision Trees', 'SVM', 'Clustering']
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    description: 'Build neural networks, CNNs, and understand the architecture behind modern AI systems.',
    icon: '🧠',
    color: 'from-cyan-500 via-blue-500 to-indigo-600',
    route: '/modules/deep-learning',
    topics: ['Neural Networks', 'CNNs', 'RNNs', 'Backpropagation', 'Transfer Learning']
  },
  {
    id: 'nlp',
    title: 'Natural Language Processing',
    description: 'Process and understand human language with transformers, embeddings, and language models.',
    icon: '💬',
    color: 'from-amber-500 via-orange-500 to-red-500',
    route: '/modules/nlp',
    topics: ['Tokenization', 'Word Embeddings', 'Transformers', 'BERT', 'GPT']
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    description: 'Learn to process and analyze visual data, from image classification to object detection and segmentation.',
    icon: '👁️',
    color: 'from-emerald-500 via-teal-500 to-cyan-500',
    route: '/modules/computer-vision',
    topics: ['Image Classification', 'Object Detection', 'Segmentation', 'Face Recognition', 'GANs']
  },
  {
    id: 'reinforcement-learning',
    title: 'Reinforcement Learning',
    description: 'Explore Q-learning, policy gradients, and train agents to make optimal decisions.',
    icon: '🎮',
    color: 'from-rose-500 via-pink-500 to-fuchsia-500',
    route: '/modules/reinforcement-learning',
    topics: ['Q-Learning', 'Policy Gradients', 'Actor-Critic', 'Deep RL']
  },
  {
    id: 'time-series',
    title: 'Time Series Analysis',
    description: 'Learn to analyze and forecast temporal data using ARIMA, LSTM, and advanced time series techniques.',
    icon: '📈',
    color: 'from-lime-500 via-green-500 to-emerald-600',
    route: '/modules/time-series',
    topics: ['ARIMA', 'Forecasting', 'Seasonal Analysis', 'LSTM for Time Series']
  },
  {
    id: 'generative-ai',
    title: 'Generative AI',
    description: 'Create stunning content with GANs, Diffusion Models, and cutting-edge generative techniques.',
    icon: '✨',
    color: 'from-purple-600 via-violet-500 to-indigo-500',
    route: '/modules/generative-ai',
    topics: ['GANs', 'Diffusion Models', 'VAEs', 'Stable Diffusion', 'Text-to-Image']
  },
  {
    id: 'mlops',
    title: 'MLOps & Deployment',
    description: 'Deploy ML models to production, monitor performance, and build scalable ML systems.',
    icon: '⚙️',
    color: 'from-sky-500 via-blue-600 to-indigo-600',
    route: '/modules/mlops',
    topics: ['Model Deployment', 'CI/CD for ML', 'Monitoring', 'Docker & Kubernetes', 'Cloud ML']
  }
];

export const getModuleById = (id: string): Module | undefined => {
  return modules.find(module => module.id === id);
};
