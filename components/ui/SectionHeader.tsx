import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  color: 'fuchsia' | 'cyan' | 'violet' | 'rose' | 'emerald';
  className?: string;
}

const colorMap = {
  fuchsia: 'border-fuchsia-500',
  cyan: 'border-cyan-500',
  violet: 'border-violet-500',
  rose: 'border-rose-500',
  emerald: 'border-emerald-500',
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, color, className = '' }) => {
  return (
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`text-3xl font-bold text-white border-l-4 pl-4 mb-8 ${colorMap[color]} ${className}`}
    >
      {title}
    </motion.h2>
  );
};