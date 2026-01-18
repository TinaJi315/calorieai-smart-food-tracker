
import React from 'react';
import { AnalysisResult } from '../types';

interface ResultViewProps {
  result: AnalysisResult;
  onAdd: () => void;
  onCancel: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ result, onAdd, onCancel }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-bottom duration-500">
      <header className="sticky top-0 z-50 flex items-center justify-between p-5 bg-white/90 backdrop-blur-md">
        <button onClick={onCancel} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100">
          <span className="material-symbols-outlined text-[28px]">chevron_left</span>
        </button>
        <h1 className="text-lg font-bold">Analysis Result</h1>
        <button onClick={onAdd} className="text-primary font-bold px-2">Log</button>
      </header>

      <main className="flex-1 px-6 pb-28 flex flex-col items-center gap-8">
        {/* Hero Image */}
        <div className="w-full relative">
          <div className="aspect-[4/3] w-full bg-gray-100 rounded-3xl shadow-soft overflow-hidden relative z-10">
            <img src={result.imageUrl} alt={result.foodName} className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/20">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-primary">auto_awesome</span>
                AI Confidence {Math.round(result.confidence)}%
              </span>
            </div>
          </div>
          <div className="absolute -bottom-4 inset-x-8 h-10 bg-primary/20 blur-xl rounded-full z-0"></div>
        </div>

        {/* Title */}
        <div className="w-full flex flex-col items-center gap-2">
          <div className="relative w-full max-w-[300px] text-center">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-primary/20 pb-1 inline-block">
              {result.foodName}
            </h2>
          </div>
          <p className="text-sm text-slate-500 font-medium">Just now • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>

        {/* Calories */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-primary text-[80px] leading-[1] font-extrabold tracking-tight drop-shadow-sm">
            {Math.round(result.calories)}
          </div>
          <span className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-2">Total Energy (Kcal)</span>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-slate-100"></div>

        {/* Macros */}
        <div className="w-full flex flex-col items-center gap-8">
          <div className="relative flex items-center justify-center">
            <div className="w-48 h-48 rounded-full conic-chart shadow-inner flex items-center justify-center">
              <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center z-10">
                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Macros</span>
                <span className="text-2xl font-bold text-slate-800">100%</span>
              </div>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 gap-3">
            <MacroRow label="Protein" subLabel="Lean muscle" value={result.protein} color="bg-primary" percentage={30} />
            <MacroRow label="Carbs" subLabel="Energy source" value={result.carbs} color="bg-accent-yellow" percentage={55} />
            <MacroRow label="Fat" subLabel="Essential fats" value={result.fat} color="bg-gray-200" percentage={15} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-gradient-to-t from-white via-white to-transparent z-40">
        <button 
          onClick={onAdd}
          className="w-full bg-primary hover:bg-primary-dark text-white text-lg font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add to Diary
        </button>
      </div>
    </div>
  );
};

const MacroRow = ({ label, subLabel, value, color, percentage }: any) => (
  <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-transparent hover:border-primary/20 transition-colors">
    <div className="flex items-center gap-3">
      <div className={`w-3 h-10 rounded-full ${color}`}></div>
      <div className="flex flex-col">
        <span className="text-sm font-bold text-slate-900">{label}</span>
        <span className="text-xs text-slate-500">{subLabel}</span>
      </div>
    </div>
    <div className="text-right">
      <span className="block text-xl font-bold text-slate-900">{Math.round(value)}g</span>
      <span className="text-xs font-semibold text-primary">{percentage}%</span>
    </div>
  </div>
);

export default ResultView;
