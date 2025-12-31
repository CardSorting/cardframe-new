import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Disc, Sparkles, Zap, Aperture } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const EpicFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const isDivine = [CardType.LIGHT, CardType.COSMIC].includes(data.type);
  const isDark = [CardType.DARK, CardType.ARCANE, CardType.DRAGON].includes(data.type);

  // --- VARIANT 1: DIVINE / COSMIC (Light, Cosmic) ---
  if (isDivine) {
     return (
       <>
         {/* Halo Effect */}
         <div className={`absolute inset-[10px] rounded-[30px] border border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.3)]`} />
         <div className={`absolute inset-[14px] rounded-[26px] border border-dashed border-white/20`} />

         {/* Cardinal Stars */}
         <div className="absolute top-2 left-1/2 -translate-x-1/2 text-white"><Sparkles size={20} className="animate-pulse" /></div>
         <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white"><Sparkles size={20} className="animate-pulse" /></div>

         {/* Corner Light Rays */}
         <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-white/20 to-transparent rounded-tl-xl" />
         <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/20 to-transparent rounded-tr-xl" />
         
         {/* Divine Badge */}
         <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
             <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-1 rounded-full border border-white/30">
                 <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]" />
                 <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em] drop-shadow-md">Divine Epic</span>
                 <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_white]" />
             </div>
         </div>
       </>
     );
  }

  // --- VARIANT 2: ARCANE / ORGANIC (Standard Epic) ---
  return (
    <>
       {/* Glowing inset border */}
       <div className={`absolute inset-[6px] rounded-xl border-2 ${theme.border} opacity-60 shadow-[0_0_15px_currentColor]`} />
       
       {/* Organic/Curved corners */}
       <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 420" preserveAspectRatio="none">
          <path d="M20,20 Q50,20 60,0" fill="none" stroke={theme.iconColor.includes('text-white') ? 'white' : 'currentColor'} strokeWidth="2" className={`${theme.text} opacity-50`} />
          <path d="M280,20 Q250,20 240,0" fill="none" stroke={theme.iconColor.includes('text-white') ? 'white' : 'currentColor'} strokeWidth="2" className={`${theme.text} opacity-50`} />
          <path d="M20,400 Q50,400 60,420" fill="none" stroke={theme.iconColor.includes('text-white') ? 'white' : 'currentColor'} strokeWidth="2" className={`${theme.text} opacity-50`} />
          <path d="M280,400 Q250,400 240,420" fill="none" stroke={theme.iconColor.includes('text-white') ? 'white' : 'currentColor'} strokeWidth="2" className={`${theme.text} opacity-50`} />
       </svg>

       {/* Energy Orbs at cardinal points */}
       <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-70`} />
       <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-70`} />
       
       <div className={`absolute top-[40%] left-0 w-[3px] h-12 rounded-r-full ${theme.accent} shadow-[0_0_10px_currentColor]`} />
       <div className={`absolute top-[40%] right-0 w-[3px] h-12 rounded-l-full ${theme.accent} shadow-[0_0_10px_currentColor]`} />

       {/* Epic Badge */}
       <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
           <div className={`relative px-8 py-2`}>
               <div className={`absolute inset-0 bg-gradient-to-r ${theme.gradient} opacity-90 blur-sm rounded-full`} />
               <div className={`absolute inset-0 border border-white/30 rounded-full`} />
               <div className="relative flex items-center gap-2">
                   <Disc size={12} className="text-white animate-[spin_3s_linear_infinite]" />
                   <span className={`text-xs font-black text-white uppercase tracking-[0.3em] drop-shadow-md`}>Epic</span>
                   <Disc size={12} className="text-white animate-[spin_3s_linear_infinite]" />
               </div>
           </div>
       </div>
    </>
  );
};

export default EpicFrame;