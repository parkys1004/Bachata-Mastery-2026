import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from './ui/GlassCard';
import { SectionHeader } from './ui/SectionHeader';

const data = [
  { name: 'Intro', energy: 20 },
  { name: 'Verse 1', energy: 40 },
  { name: 'Chorus', energy: 75 },
  { name: 'Verse 2', energy: 50 },
  { name: 'Mambo', energy: 95 },
  { name: 'Outro', energy: 30 },
];

export const MusicalitySection: React.FC = () => {
  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <GlassCard className="order-2 lg:order-1 p-6 shadow-2xl shadow-cyan-900/20">
          <h3 className="text-lg font-bold text-white mb-4 pl-2 border-l-2 border-cyan-500">곡 구성별 에너지 흐름</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#CBD5E1' }} axisLine={false} tickLine={false} />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="energy" stroke="#06B6D4" fillOpacity={1} fill="url(#colorEnergy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-500 mt-4">섹션별 에너지 변화와 적합한 댄스 스타일</p>
        </GlassCard>

        <div className="order-1 lg:order-2 space-y-8">
          <SectionHeader title="C. 음악성 및 예술적 표현" color="violet" />
          <div className="space-y-4">
            <GlassCard className="p-4 border-l-4 border-l-cyan-500" delay={0.1}>
              <strong className="text-cyan-400 text-lg">1. 데레초 (Intro/Verse)</strong>
              <p className="text-slate-300 mt-1">낮은 에너지. 파트너와의 커넥션에 집중하며 부드러운 베이직 스텝 운용.</p>
            </GlassCard>
            <GlassCard className="p-4 border-l-4 border-l-fuchsia-500" delay={0.2}>
              <strong className="text-fuchsia-400 text-lg">2. 마하오 (Chorus)</strong>
              <p className="text-slate-300 mt-1">에너지 상승. 오픈 포지션 풋워크 및 다이내믹한 이동.</p>
            </GlassCard>
            <GlassCard className="p-4 border-l-4 border-l-violet-500" delay={0.3}>
              <strong className="text-violet-400 text-lg">3. 맘보 (Solo)</strong>
              <p className="text-slate-300 mt-1">클라이맥스. 레킨토(기타) 선율에 맞춘 빠른 턴과 샤프한 힙 히트.</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};