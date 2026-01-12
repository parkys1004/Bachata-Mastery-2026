import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pb-16 pt-20 lg:pt-32">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?blur=10')] opacity-10 bg-cover bg-center" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 text-sm font-bold tracking-widest text-cyan-400 uppercase"
        >
          2026 운동역학 기반 통합 가이드
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl leading-tight"
        >
          바차타 댄스 마스터를 위한<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500 animate-gradient-x">
            통합 트레이닝 & 심층 분석
          </span>
        </motion.h1>
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1, duration: 1 }}
           className="w-24 h-1 bg-gradient-to-r from-fuchsia-500 to-cyan-500 mx-auto mt-8 rounded-full"
        />
      </div>
    </header>
  );
};