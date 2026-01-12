import React from 'react';
import { Hero } from './components/Hero';
import { BiomechanicsSection } from './components/BiomechanicsSection';
import { StylesSection } from './components/StylesSection';
import { MusicalitySection } from './components/MusicalitySection';
import { CurriculumSection } from './components/CurriculumSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-fuchsia-500 selection:text-white overflow-x-hidden font-sans">
      <Hero />
      <main className="container mx-auto px-4 py-12 space-y-32">
        <BiomechanicsSection />
        <StylesSection />
        <MusicalitySection />
        <CurriculumSection />
        <DiagnosticsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;