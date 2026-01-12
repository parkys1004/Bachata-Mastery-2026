import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GlassCard } from './ui/GlassCard';
import { SectionHeader } from './ui/SectionHeader';

const data = [
  { name: '도미니칸', Footwork: 90, BodyWave: 10, TurnPatterns: 20 },
  { name: '센슈얼', Footwork: 20, BodyWave: 90, TurnPatterns: 40 },
  { name: '모던/퓨전', Footwork: 50, BodyWave: 60, TurnPatterns: 80 },
];

export const StylesSection: React.FC = () => {
  return (
    <section>
      <div className="mb-8">
        <SectionHeader title="B. 스타일별 핵심 역량 분석" color="cyan" />
      </div>
      <GlassCard className="p-6 md:p-8">
        <div className="h-[400px] w-full mb-8">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#CBD5E1' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#CBD5E1' }} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#F8FAFC' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="Footwork" name="풋워크" fill="#D946EF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="BodyWave" name="바디 웨이브" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="TurnPatterns" name="턴 패턴" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-center">
          <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/50">
            <strong className="text-fuchsia-400 block mb-2 text-lg">도미니칸</strong>
            <span className="text-slate-300">정교한 풋워크 & 싱코페이션</span>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/50">
            <strong className="text-cyan-400 block mb-2 text-lg">센슈얼</strong>
            <span className="text-slate-300">바디 웨이브 & 무게 중심 분배</span>
          </div>
          <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-700/50">
            <strong className="text-violet-400 block mb-2 text-lg">모던/퓨전</strong>
            <span className="text-slate-300">턴 패턴 연결 & 플로우 유지</span>
          </div>
        </div>
      </GlassCard>
    </section>
  );
};