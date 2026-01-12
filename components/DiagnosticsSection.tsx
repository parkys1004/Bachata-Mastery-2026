import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { GlassCard } from './ui/GlassCard';
import { SectionHeader } from './ui/SectionHeader';

const radarData = [
  { subject: '타이밍 정확도', MyScore: 75, Advanced: 90, fullMark: 100 },
  { subject: '프레임 안정성', MyScore: 60, Advanced: 90, fullMark: 100 },
  { subject: '아이솔레이션', MyScore: 50, Advanced: 90, fullMark: 100 },
  { subject: '플로어 매너', MyScore: 80, Advanced: 90, fullMark: 100 },
  { subject: '음악 해석력', MyScore: 55, Advanced: 90, fullMark: 100 },
  { subject: '즉흥성', MyScore: 45, Advanced: 90, fullMark: 100 },
];

export const DiagnosticsSection: React.FC = () => {
  return (
    <section className="pb-12">
      <SectionHeader title="D. 자가 점검 및 레벨 진단" color="rose" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <GlassCard className="p-6 shadow-2xl shadow-rose-900/10">
          <h3 className="text-lg font-bold text-white text-center mb-4">내 스킬 밸런스 확인</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#E2E8F0', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="내 현재 실력"
                  dataKey="MyScore"
                  stroke="#D946EF"
                  strokeWidth={2}
                  fill="#D946EF"
                  fillOpacity={0.4}
                />
                <Radar
                  name="고급(Advanced) 기준"
                  dataKey="Advanced"
                  stroke="#FFFFFF"
                  strokeOpacity={0.3}
                  strokeWidth={1}
                  fill="#FFFFFF"
                  fillOpacity={0.05}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 overflow-hidden">
          <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">레벨별 상세 기준표</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-slate-300">
              <thead>
                <tr>
                  <th className="p-3 text-left bg-cyan-500/10 text-cyan-400 font-bold w-1/4">평가 항목</th>
                  <th className="p-3 text-left bg-cyan-500/10 text-slate-400 font-normal w-1/4">초급</th>
                  <th className="p-3 text-left bg-cyan-500/10 text-cyan-400 font-bold w-1/4">중급</th>
                  <th className="p-3 text-left bg-cyan-500/10 text-fuchsia-400 font-bold w-1/4">고급</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-white">타이밍 & 리듬</td>
                  <td className="p-3">1, 5 카운트만 인지. 가끔 박자를 놓침.</td>
                  <td className="p-3">싱코페이션 시도. 베이스/봉고 구분 가능.</td>
                  <td className="p-3">악기(레킨토, 귀라)별로 몸을 쪼개서 표현.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-white">프레임 & 커넥션</td>
                  <td className="p-3">팔 힘으로 당기거나 프레임이 무너짐.</td>
                  <td className="p-3">텐션 유지 가능. 회전 축이 안정적임.</td>
                  <td className="p-3">등(광배근)으로 리딩. 호흡까지 연결됨.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-white">패턴 & 플로우</td>
                  <td className="p-3">베이직 턴 위주. 동작이 끊김.</td>
                  <td className="p-3">연속 턴, 핸드 트릭 가능. 패턴 암기 위주.</td>
                  <td className="p-3">패턴을 잊고 음악에 맞춰 즉흥적(Flow) 연결.</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-white">플로어 크래프트</td>
                  <td className="p-3">주변을 보지 못함. 충돌 잦음.</td>
                  <td className="p-3">공간 확보 후 기술 시도. 충돌 방지 가능.</td>
                  <td className="p-3">타인의 동선을 예측하고 파트너를 보호함.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/30 rounded text-xs text-rose-300">
            <strong>* 자가 진단 팁:</strong> 모든 항목이 '중급' 이상일 때 정체기가 올 수 있습니다. 이때는 '고급' 항목 중 하나(예: 뮤지컬리티)를 집중 공략하세요.
          </div>
        </GlassCard>
      </div>

      <MistakesSection />
    </section>
  );
};

const MistakesSection: React.FC = () => {
    const mistakes = [
        { title: "1. 팔씨름 (Tension)", desc: "손을 꽉 쥐지 말고 등 근육 사용하기." },
        { title: "2. 박자 무시", desc: "멜로디보다 '쿵' 소리(베이스) 듣기." },
        { title: "3. 위험한 딥", desc: "허벅지로 지탱하고 천천히 내려가기." },
        { title: "4. 패턴 과다", desc: "여백의 미(Pause) 활용하기." },
        { title: "5. 시선 처리", desc: "바닥 보지 말고 파트너/정면 응시." },
    ];

    return (
        <GlassCard className="p-6 border border-slate-700 bg-slate-800/40">
            <h3 className="text-xl font-bold text-white mb-6">🚫 일반적인 실수 (Common Mistakes) TOP 5 & 해결책</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {mistakes.map((m, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -5 }}
                        className="p-4 bg-slate-900/80 rounded border-l-2 border-rose-500 shadow-lg"
                    >
                        <strong className="block text-rose-400 text-sm mb-2">{m.title}</strong>
                        <p className="text-xs text-slate-400">{m.desc}</p>
                    </motion.div>
                ))}
            </div>
        </GlassCard>
    );
}