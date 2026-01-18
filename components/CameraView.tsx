
import React, { useRef, useState } from 'react';
import { analyzeFoodImage } from '../services/geminiService';
import { AnalysisResult } from '../types';

interface CameraViewProps {
  onAnalysisComplete: (result: AnalysisResult) => void;
  onClose: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ onAnalysisComplete, onClose }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCaptureClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        const result = await analyzeFoodImage(base64);
        onAnalysisComplete(result);
      } catch (err) {
        alert("Failed to analyze food. Please try again.");
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-between py-12 px-6 overflow-hidden">
      {/* Simulation UI */}
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" 
          alt="Camera Preview" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
      </div>

      <header className="relative w-full flex items-center justify-between z-10">
        <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
          <span className="material-symbols-outlined">flash_on</span>
        </button>
        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
          <button onClick={onClose} className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
      </header>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        {isAnalyzing ? (
           <div className="flex flex-col items-center gap-6 animate-pulse">
              <div className="w-32 h-32 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
              <p className="text-white text-lg font-bold tracking-widest uppercase">AI is analyzing...</p>
           </div>
        ) : (
          <div className="relative w-72 h-72 border-[3px] border-primary rounded-3xl shadow-[0_0_20px_rgba(157,186,140,0.5)]">
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-white rounded-tl-xl opacity-50"></div>
            <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-white rounded-tr-xl opacity-50"></div>
            <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-white rounded-bl-xl opacity-50"></div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-white rounded-br-xl opacity-50"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <div className="w-4 h-[1px] bg-white"></div>
              <div className="h-4 w-[1px] bg-white absolute"></div>
            </div>
          </div>
        )}
      </div>

      <footer className="relative z-10 w-full flex flex-col items-center gap-10">
        {!isAnalyzing && (
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-xl rounded-2xl shadow-soft">
            <span className="material-symbols-outlined text-primary">center_focus_strong</span>
            <span className="text-sm font-semibold text-gray-800">Point at your meal</span>
          </div>
        )}

        <div className="flex items-center justify-between w-full px-4">
          <button onClick={handleCaptureClick} className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white/40 shadow-lg active:scale-95 transition-transform">
            <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
          </button>

          <button 
            disabled={isAnalyzing}
            onClick={handleCaptureClick}
            className="w-20 h-20 rounded-full bg-accent-yellow border-[5px] border-white/20 shadow-2xl flex items-center justify-center active:scale-90 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-white/10"></div>
          </button>

          <button className="w-14 h-14 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white flex items-center justify-center">
            <span className="material-symbols-outlined">history</span>
          </button>
        </div>
      </footer>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </div>
  );
};

export default CameraView;
