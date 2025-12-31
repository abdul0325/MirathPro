import React, { useState } from 'react';
import { Calculator } from './components/Calculator';
import { ResultsDashboard } from './components/ResultsDashboard';
import { Chatbot } from './components/Chatbot';
import { MediaStudio } from './components/MediaStudio';
import { calculateInheritance } from './services/inheritanceEngine';
import { AppState, Gender, Sect, CalculationResult } from './types';
import { APP_NAME, APP_DESC } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    deceasedGender: Gender.MALE,
    sect: Sect.SUNNI,
    relatives: [],
    assets: [],
    showResults: false,
  });

  const [result, setResult] = useState<CalculationResult | null>(null);

  const handleCalculate = () => {
    const calcResult = calculateInheritance(appState);
    setResult(calcResult);
    setAppState(prev => ({ ...prev, showResults: true }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAppState({
      deceasedGender: Gender.MALE,
      sect: Sect.SUNNI,
      relatives: [],
      assets: [],
      showResults: false,
    });
    setResult(null);
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-950 relative selection:bg-emerald-500/30">
      
      {/* Background Layer: Lawful/Professional Theme */}
      <div className="fixed inset-0 z-0">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(#fbbf24 1px, transparent 1px), linear-gradient(90deg, #fbbf24 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
        }}></div>
        
        {/* Deep Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-900/80 via-slate-950 to-slate-950"></div>
        
        {/* Top Spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-emerald-900/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-6 md:py-10 max-w-7xl">
        
        {/* Header */}
        <header className="text-center mb-8 md:mb-12 animate-fadeIn">
          <div className="inline-block p-4 rounded-full bg-slate-900/50 border border-emerald-500/20 backdrop-blur-sm mb-4 shadow-2xl">
             <span className="text-3xl md:text-4xl font-serif gold-text tracking-widest drop-shadow-lg">MIRATH PRO</span>
          </div>
          <p className="text-slate-400 mt-2 font-light tracking-wide text-sm md:text-base max-w-xl mx-auto">{APP_DESC}</p>
        </header>

        {/* Main Interface */}
        <main className="space-y-12">
          {!appState.showResults ? (
            <>
               <Calculator 
                 state={appState} 
                 setState={setAppState} 
                 onCalculate={handleCalculate} 
               />
               
               <div className="border-t border-slate-800/50 my-12 w-2/3 mx-auto"></div>
               
               <MediaStudio />
            </>
          ) : (
            <ResultsDashboard result={result} onReset={handleReset} />
          )}
        </main>

        {/* Footer */}
        <footer className="mt-20 text-center text-slate-600 text-xs md:text-sm no-print">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. Calculations should be verified by a qualified scholar.</p>
        </footer>
      </div>

      <Chatbot />
    </div>
  );
};

export default App;