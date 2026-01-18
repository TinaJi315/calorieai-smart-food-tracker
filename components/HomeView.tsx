
import React from 'react';
import { UserStats, Meal } from '../types';

interface HomeViewProps {
  stats: UserStats;
  meals: Meal[];
  onScan: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ stats, meals, onScan }) => {
  const caloriesLeft = stats.dailyGoal - stats.consumedCalories;
  const progress = Math.min((stats.consumedCalories / stats.dailyGoal) * 100, 100);
  const circumference = 2 * Math.PI * 15.9155;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="px-6 pt-10 animate-in fade-in duration-500">
      <header className="flex items-center justify-between mb-8">
        <div className="flex flex-col">
          <span className="text-text-sub text-sm font-medium">Hello,</span>
          <h1 className="text-text-main text-2xl font-bold tracking-tight">{stats.name}</h1>
        </div>
        <button className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-text-main relative">
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-accent-yellow rounded-full border-2 border-white"></div>
        </button>
      </header>

      {/* Hero Circular Progress */}
      <section className="mb-8 flex justify-center items-center flex-col">
        <div className="relative w-64 h-64">
          <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 36 36">
            <circle className="circle-bg" cx="18" cy="18" r="15.9155" />
            <circle 
              className="circle stroke-primary" 
              cx="18" cy="18" r="15.9155" 
              strokeDasharray={`${progress}, 100`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="text-text-sub text-sm font-medium mb-1">Calories Left</div>
            <div className="text-5xl font-extrabold text-text-main tracking-tight">
              {caloriesLeft.toLocaleString()}
            </div>
            <div className="mt-2 text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              Goal: {stats.dailyGoal.toLocaleString()}
            </div>
          </div>
        </div>
      </section>

      {/* Scan Button */}
      <div className="flex justify-center -mt-4 mb-10">
        <button 
          onClick={onScan}
          className="group relative flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-3xl shadow-soft transition-all duration-300 transform active:scale-95 w-full max-w-[280px]"
        >
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
            <span className="material-symbols-outlined text-[24px]">photo_camera</span>
          </div>
          <span className="text-lg font-bold tracking-wide">Scan Meal</span>
        </button>
      </div>

      {/* Macros */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-text-main">Daily Macros</h3>
          <button className="text-sm font-semibold text-primary">Details</button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <MacroCard 
            label="Protein" 
            value={stats.proteinConsumed} 
            goal={stats.proteinGoal} 
            color="bg-primary" 
            icon="set_meal" 
            iconBg="bg-primary/10"
            iconColor="text-primary"
          />
          <MacroCard 
            label="Carbs" 
            value={stats.carbsConsumed} 
            goal={stats.carbsGoal} 
            color="bg-accent-yellow" 
            icon="bakery_dining" 
            iconBg="bg-accent-yellow/20"
            iconColor="text-[#dcb65b]"
          />
          <MacroCard 
            label="Fat" 
            value={stats.fatConsumed} 
            goal={stats.fatGoal} 
            color="bg-primary opacity-60" 
            icon="opacity" 
            iconBg="bg-orange-50"
            iconColor="text-orange-400"
          />
        </div>
      </section>

      {/* Recent Activity */}
      <section>
        <h3 className="text-lg font-bold text-text-main mb-4">Today's Meals</h3>
        <div className="flex flex-col gap-4">
          {meals.map((meal) => (
            <div key={meal.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className="h-16 w-16 rounded-xl bg-gray-200 overflow-hidden shrink-0 shadow-sm">
                <img src={meal.imageUrl} alt={meal.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex flex-col flex-1">
                <h4 className="text-base font-bold text-text-main leading-tight">{meal.name}</h4>
                <span className="text-xs text-text-sub mt-1">{meal.type} • {meal.time}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-text-main">{meal.calories}</span>
                <span className="text-[10px] text-text-sub uppercase tracking-wider font-semibold">kcal</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

interface MacroCardProps {
  label: string;
  value: number;
  goal: number;
  color: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}

const MacroCard: React.FC<MacroCardProps> = ({ label, value, goal, color, icon, iconBg, iconColor }) => {
  const progress = Math.min((value / goal) * 100, 100);
  return (
    <div className="flex flex-col bg-white rounded-2xl p-4 shadow-card border border-gray-100">
      <div className={`w-10 h-10 rounded-full ${iconBg} flex items-center justify-center ${iconColor} mb-3`}>
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
      <span className="text-sm font-bold text-text-main">{label}</span>
      <div className="flex items-end gap-1 mt-1 mb-2">
        <span className="text-xs font-semibold text-text-sub">{value}</span>
        <span className="text-[10px] text-gray-400">/ {goal}g</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div className={`${color} h-full rounded-full transition-all duration-500`} style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
};

export default HomeView;
