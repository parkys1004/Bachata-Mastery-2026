import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12 text-center mt-20">
      <div className="container mx-auto px-4">
        <p className="text-slate-500 text-sm">© 2026 바차타 마스터리.</p>
        <p className="text-slate-600 text-xs mt-2">운동역학 기반 통합 가이드 프로젝트</p>
      </div>
    </footer>
  );
};