
import React from 'react';
import { UserStats, Meal } from '../types';

interface StatsViewProps {
  stats: UserStats;
  meals: Meal[];
}

const StatsView: React.FC<StatsViewProps> = ({ stats, meals }) => {
  // Mock data for weekly trend
  const weeklyData = [
    { day: 'Mon', kcal: 1650 },
    { day: 'Tue', kcal: 2100 },
    { day: 'Wed', kcal: 1950 },
    { day: 'Thu', kcal: 2600 },
    { day: 'Fri', kcal: 2200 },
    { day: 'Sat', kcal: 1400 },
    { day: 'Sun', kcal: 1900 },
  ];

  const maxKcal = 3000; // Set a fixed upper bound for consistency
  const chartHeight = 160;
  const chartWidth = 340;
  const padding = 20;

  // Calculate coordinates for the line chart
  const points = weeklyData.map((data, i) => {
    const x = (i * (chartWidth / (weeklyData.length - 1)));
    const y = chartHeight - (data.kcal / maxKcal) * chartHeight;
    return { x, y, kcal: data.kcal };
  });

  // Create SVG path string
  const linePath = points.reduce((acc, point, i) => {
    return acc + (i === 0 ? `M ${point.x} ${point.y}` : ` L ${point.x} ${point.y}`);
  }, "");

  // Create area path string (closing the loop at the bottom)
  const areaPath = linePath + ` L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

  return (
    <div className="px-6 pt-10 animate-in fade-in duration-500 pb-10">
      <header className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold leading-tight tracking-tight text-text-main">Analytics</h2>
        <div className="bg-gray-100 rounded-xl p-1 flex gap-1">
          <button className="px-4 py-1.5 text-xs font-bold rounded-lg bg-white shadow-sm text-text-main">Week</button>
          <button className="px-4 py-1.5 text-xs font-bold rounded-lg text-text-sub">Month</button>
        </div>
      </header>

      {/* Weekly Progress Card with Gradient Line Chart */}
      <section className="bg-white rounded-3xl shadow-soft p-6 border border-gray-100 mb-6 overflow-hidden">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-[10px] font-bold text-text-sub uppercase tracking-widest mb-1">Weekly Average</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-text-main tracking-tighter">1,985</span>
              <span className="text-xs font-bold text-primary">kcal/day</span>
            </div>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-orange-500 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              +12% vs last week
            </div>
          </div>
        </div>

        {/* Line Chart SVG */}
        <div className="relative w-full h-[180px] mt-4">
          <svg 
            viewBox={`0 0 ${chartWidth} ${chartHeight + padding}`} 
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              {/* Vertical Gradient for the Line and Area */}
              <linearGradient id="kcalGradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#9dba8c" />    {/* Green (Low) */}
                <stop offset="50%" stopColor="#FDE7B4" />   {/* Yellow (Mid) */}
                <stop offset="100%" stopColor="#ef4444" />  {/* Red (High) */}
              </linearGradient>
              
              <linearGradient id="areaGradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#9dba8c" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#FDE7B4" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
              </linearGradient>

              <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
                <feOffset dx="0" dy="4" result="offsetblur" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.2" />
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid Lines */}
            {[0, 0.5, 1].map((p) => (
              <line 
                key={p} 
                x1="0" y1={chartHeight * p} 
                x2={chartWidth} y2={chartHeight * p} 
                stroke="#f3f4f6" 
                strokeWidth="1" 
                strokeDasharray="4 4" 
              />
            ))}

            {/* Area under the line */}
            <path d={areaPath} fill="url(#areaGradient)" />

            {/* The Main Line */}
            <path 
              d={linePath} 
              fill="none" 
              stroke="url(#kcalGradient)" 
              strokeWidth="4" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              filter="url(#shadow)"
            />

            {/* Data Points */}
            {points.map((p, i) => (
              <circle 
                key={i} 
                cx={p.x} 
                cy={p.y} 
                r="5" 
                fill="white" 
                stroke={p.kcal > 2300 ? "#ef4444" : p.kcal > 1800 ? "#FDE7B4" : "#9dba8c"}
                strokeWidth="3"
                className="transition-all duration-300 hover:r-7 cursor-pointer"
              />
            ))}
          </svg>
        </div>

        {/* X-Axis Labels */}
        <div className="flex justify-between mt-4 px-1">
          {weeklyData.map((data) => (
            <span key={data.day} className="text-[10px] font-bold text-text-sub uppercase tracking-widest">{data.day}</span>
          ))}
        </div>
      </section>

      {/* Macro Breakdown */}
      <section className="mb-6">
        <h3 className="text-lg font-bold text-text-main mb-4 tracking-tight">Nutrient Balance</h3>
        <div className="bg-white rounded-3xl shadow-soft p-6 border border-gray-100">
          <div className="flex items-center gap-8 mb-6">
            <div className="relative w-24 h-24 shrink-0">
              <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 36 36">
                <circle className="stroke-gray-100 fill-none" strokeWidth="3.5" cx="18" cy="18" r="15.9155" />
                <circle className="stroke-primary fill-none" strokeWidth="3.5" strokeDasharray="45 100" cx="18" cy="18" r="15.9155" />
                <circle className="stroke-accent-yellow fill-none" strokeWidth="3.5" strokeDasharray="30 100" strokeDashoffset="-45" cx="18" cy="18" r="15.9155" />
                <circle className="stroke-orange-300 fill-none" strokeWidth="3.5" strokeDasharray="25 100" strokeDashoffset="-75" cx="18" cy="18" r="15.9155" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] font-extrabold text-text-main">100%</span>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              <MacroIndicator label="Carbs" value="45%" color="bg-primary" />
              <MacroIndicator label="Protein" value="30%" color="bg-accent-yellow" />
              <MacroIndicator label="Fat" value="25%" color="bg-orange-300" />
            </div>
          </div>
          <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
            <p className="text-xs font-medium text-text-sub leading-relaxed">
              Your protein intake is <span className="text-primary font-bold">on track</span>. Consider reducing processed carbs for dinner to hit your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section>
        <h3 className="text-lg font-bold text-text-main mb-4 tracking-tight">Daily Insights</h3>
        <div className="grid grid-cols-2 gap-4">
          <InsightCard 
            title="Best Performance" 
            value="Tuesday" 
            subValue="Optimized intake" 
            icon="sentiment_very_satisfied" 
            color="text-primary" 
            bg="bg-primary/10"
          />
          <InsightCard 
            title="Avg Water" 
            value="2.4L" 
            subValue="8 Glasses" 
            icon="water_drop" 
            color="text-blue-500" 
            bg="bg-blue-50"
          />
        </div>
      </section>
    </div>
  );
};

const MacroIndicator = ({ label, value, color }: any) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${color}`}></div>
      <span className="text-xs font-bold text-text-main">{label}</span>
    </div>
    <span className="text-xs font-bold text-text-sub">{value}</span>
  </div>
);

const InsightCard = ({ title, value, subValue, icon, color, bg }: any) => (
  <div className="bg-white p-5 rounded-3xl shadow-card border border-gray-100 flex flex-col gap-1">
    <div className={`w-10 h-10 rounded-2xl ${bg} ${color} flex items-center justify-center mb-2`}>
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
    </div>
    <h4 className="text-[10px] font-bold text-text-sub uppercase tracking-widest">{title}</h4>
    <p className="text-sm font-extrabold text-text-main tracking-tight">{value}</p>
    <p className="text-[10px] text-text-sub font-medium">{subValue}</p>
  </div>
);

export default StatsView;
