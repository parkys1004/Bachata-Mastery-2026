import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { GlassCard } from './ui/GlassCard';
import { SectionHeader } from './ui/SectionHeader';

const data = [
  { subject: '광배근 사용', A: 95, B: 30, fullMark: 100 },
  { subject: '코어 활성', A: 95, B: 40, fullMark: 100 },
  { subject: '골반 8자', A: 90, B: 50, fullMark: 100 },
  { subject: '무릎 유연성', A: 90, B: 40, fullMark: 100 },
  { subject: '텐션 최소화', A: 90, B: 30, fullMark: 100 },
  { subject: '접지력', A: 95, B: 50, fullMark: 100 },
];

export const BiomechanicsSection: React.FC = () => {
  return (
    <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <SectionHeader title="A. 기술적/신체역학적 분석" color="fuchsia" />
          
          <div className="space-y-6">
            <GlassCard className="p-6 border-l-4 border-l-fuchsia-500">
              <h3 className="text-fuchsia-400 font-bold text-lg mb-2">1. 기본기(Basics)의 재정의</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                단순한 스텝을 넘어, 바차타의 핵심인 <strong>'쿠반 모션(Cuban Motion)'</strong>을 해부학적으로 분석합니다.
                <br/><br/>
                • <strong className="text-white">골반의 8자 운동:</strong> 척추를 중심으로 골반이 수평 8자를 그리며 회전.<br/>
                • <strong className="text-white">무릎의 메커니즘:</strong> 체중 이동 시 무릎의 굽힘(Flexion)과 펴짐(Extension)이 만드는 자연스러운 힙 무브먼트.
              </p>
            </GlassCard>
            <GlassCard className="p-6 border-l-4 border-l-fuchsia-500" delay={0.2}>
              <h3 className="text-fuchsia-400 font-bold text-lg mb-2">2. 프레임과 텐션</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                • <strong className="text-white">상체 프레임:</strong> 견갑골을 안정화하여 파트너와의 공간 유지.<br/>
                • <strong className="text-white">커넥션 원리:</strong> 손끝 힘이 아닌 <strong>등 근육(Latissimus Dorsi, 광배근)</strong>을 활용하여 신호를 전달.
              </p>
            </GlassCard>
          </div>
        </div>
        
        <GlassCard className="p-6 h-full flex flex-col justify-center shadow-fuchsia-900/20" delay={0.4}>
          <h3 className="text-center text-white font-bold mb-4">신체 역학적 활성도 분석</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#E2E8F0', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="마스터 레벨"
                  dataKey="A"
                  stroke="#06B6D4"
                  strokeWidth={2}
                  fill="#06B6D4"
                  fillOpacity={0.3}
                />
                <Radar
                  name="초급자 레벨"
                  dataKey="B"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  fill="#94A3B8"
                  fillOpacity={0.2}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-slate-500 mt-4">초급자(회색) vs 마스터(청록색) 근육 사용 패턴 비교</p>
        </GlassCard>
      </div>
    </section>
  );
};