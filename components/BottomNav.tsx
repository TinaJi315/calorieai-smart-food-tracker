
import React from 'react';
import { AppView } from '../types';

interface BottomNavProps {
  activeTab: AppView;
  onTabChange: (view: AppView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white/90 backdrop-blur-lg border-t border-gray-100 px-6 py-4 pb-8 z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.03)]">
      <div className="flex justify-around items-center px-4">
        <button 
          onClick={() => onTabChange(AppView.HOME)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === AppView.HOME ? 'text-primary' : 'text-gray-400 hover:text-text-main'}`}
        >
          <span className={`material-symbols-outlined text-[28px] ${activeTab === AppView.HOME ? 'fill-current' : ''}`}>home</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>

        <button 
          onClick={() => onTabChange(AppView.STATS)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === AppView.STATS ? 'text-primary' : 'text-gray-400 hover:text-text-main'}`}
        >
          <span className="material-symbols-outlined text-[28px]">bar_chart</span>
          <span className="text-[10px] font-bold">Stats</span>
        </button>

        <button 
          onClick={() => onTabChange(AppView.PROFILE)}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === AppView.PROFILE ? 'text-primary' : 'text-gray-400 hover:text-text-main'}`}
        >
          <span className={`material-symbols-outlined text-[28px] ${activeTab === AppView.PROFILE ? 'fill-current' : ''}`}>person</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;
