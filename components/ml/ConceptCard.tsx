'use client';

import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConceptCardProps {
  type: 'info' | 'warning' | 'tip' | 'definition' | 'example';
  title: string;
  children: ReactNode;
  collapsible?: boolean;
  icon?: string;
}

export default function ConceptCard({
  type,
  title,
  children,
  collapsible = false,
  icon
}: ConceptCardProps) {
  const [isOpen, setIsOpen] = useState(true);

  const typeStyles = {
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-300',
      title: 'text-blue-900',
      icon: icon || '💡'
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-400',
      title: 'text-yellow-900',
      icon: icon || '⚠️'
    },
    tip: {
      bg: 'bg-green-50',
      border: 'border-green-300',
      title: 'text-green-900',
      icon: icon || '✨'
    },
    definition: {
      bg: 'bg-purple-50',
      border: 'border-purple-300',
      title: 'text-purple-900',
      icon: icon || '📖'
    },
    example: {
      bg: 'bg-orange-50',
      border: 'border-orange-300',
      title: 'text-orange-900',
      icon: icon || '📝'
    }
  };

  const style = typeStyles[type];

  return (
    <div className={`my-8 rounded-xl border-2 ${style.border} ${style.bg} overflow-hidden shadow-md`}>
      {/* Header */}
      <div
        className={`p-6 flex items-center justify-between ${collapsible ? 'cursor-pointer' : ''}`}
        onClick={() => collapsible && setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">{style.icon}</span>
          <h3 className={`text-2xl font-bold ${style.title}`}>{title}</h3>
        </div>

        {collapsible && (
          <motion.div
            animate={{ rotate: isOpen ? 0 : -90 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-2xl">▼</span>
          </motion.div>
        )}
      </div>

      {/* Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={collapsible ? { height: 0, opacity: 0 } : { height: 'auto', opacity: 1 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 text-gray-800 text-lg leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
