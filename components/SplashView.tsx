
import React from 'react';

const SplashView: React.FC = () => {
  return (
    <div className="h-screen w-full flex flex-col justify-between items-center bg-white overflow-hidden relative">
      <div className="absolute top-[-10%] right-[-10%] h-[50vh] w-[50vh] rounded-full bg-accent-yellow/40 blur-[80px]"></div>
      <div className="absolute bottom-[-5%] left-[-10%] h-[40vh] w-[40vh] rounded-full bg-primary/20 blur-[80px]"></div>

      <div className="flex-1 flex flex-col items-center justify-center gap-8 relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="relative flex items-center justify-center h-32 w-32 bg-white rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(157,186,140,0.3)] border border-gray-50">
          <span className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-br from-primary to-primary-dark text-[80px] font-variation-fill">eco</span>
        </div>
        <div className="text-center space-y-1">
          <h1 className="text-text-main tracking-tight text-[40px] font-extrabold leading-tight">CalorieAI</h1>
          <p className="text-text-sub text-lg font-medium tracking-wide">Snap. Track. Eat.</p>
        </div>
      </div>

      <div className="w-full px-12 pb-20 flex flex-col items-center gap-6 relative z-10">
        <div className="w-full max-w-[200px] flex flex-col gap-3">
          <p className="text-text-main text-xs font-bold tracking-widest uppercase opacity-70 text-center">Starting up...</p>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full w-[60%] animate-[pulse_1.5s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashView;
