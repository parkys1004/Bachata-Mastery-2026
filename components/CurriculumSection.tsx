import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { motion } from 'framer-motion';

const weeks = [
  {
    title: "Weeks 1-3: 기본기",
    desc: "골반 8자 운동, 정확한 체중 이동 (Solo/Partner)",
    color: "border-cyan-500",
    bg: "from-cyan-500/10 to-transparent"
  },
  {
    title: "Weeks 4-6: 아이솔레이션",
    desc: "흉곽 슬라이드, 바디 웨이브, 벽 훈련",
    color: "border-fuchsia-500",
    bg: "from-fuchsia-500/10 to-transparent"
  },
  {
    title: "Weeks 7-9: 턴 & 패턴",
    desc: "스팟팅, 더블 턴 밸런스, 패턴 연결성",
    color: "border-violet-500",
    bg: "from-violet-500/10 to-transparent"
  },
  {
    title: "Weeks 10-12: 소셜 실전",
    desc: "악기별 쪼개기, 공간 제약 훈련, 즉흥성",
    color: "border-emerald-500",
    bg: "from-emerald-500/10 to-transparent"
  }
];

export const CurriculumSection: React.FC = () => {
  return (
    <section className="relative">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">3. [훈련] 12주 집중 트레이닝 커리큘럼</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {weeks.map((week, index) => (
          <GlassCard key={index} delay={index * 0.1} className={`p-6 border-t-4 ${week.color} bg-gradient-to-b ${week.bg} hover:scale-105 transition-transform duration-300`}>
            <h3 className="font-bold text-white text-lg mb-2">{week.title}</h3>
            <p className="text-sm text-slate-300">{week.desc}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};