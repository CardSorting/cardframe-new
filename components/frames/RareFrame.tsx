import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Crosshair, Activity, Hexagon, Zap, Shield } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const RareFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const isElemental = [CardType.FIRE, CardType.WATER, CardType.EARTH, CardType.NATURE, CardType.ELECTRIC].includes(data.type);

  // --- VARIANT 1: ELEMENTAL SHIELD (Fire, Water, Earth, etc) ---
  if (isElemental) {
    return (
      <>
        {/* Elemental Noise Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        
        {/* Double Border */}
        <div className={`absolute inset-2 border-2 ${theme.border} opacity-70 rounded-xl`} />
        <div className={`absolute inset-3 border-[1px] ${theme.border} opacity-30 rounded-lg`} />

        {/* Elemental Corner Accents */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-80" viewBox="0 0 340 500">
             <path d="M 20 20 L 60 20 L 20 60 Z" fill="none" stroke="currentColor" className={theme.text} strokeWidth="1" />
             <path d="M 320 20 L 280 20 L 320 60 Z" fill="none" stroke="currentColor" className={theme.text} strokeWidth="1" />
             <path d="M 20 480 L 60 480 L 20 440 Z" fill="none" stroke="currentColor" className={theme.text} strokeWidth="1" />
             <path d="M 320 480 L 280 480 L 320 440 Z" fill="none" stroke="currentColor" className={theme.text} strokeWidth="1" />
        </svg>

        {/* Side Pillars */}
        <div className={`absolute top-1/4 bottom-1/4 left-1 w-1 bg-gradient-to-b ${theme.gradient} opacity-50 rounded-full`} />
        <div className={`absolute top-1/4 bottom-1/4 right-1 w-1 bg-gradient-to-b ${theme.gradient} opacity-50 rounded-full`} />

        {/* Rare Element Badge */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <div className={`bg-neutral-900/80 border ${theme.border} px-4 py-1 rounded-full flex items-center gap-2 backdrop-blur-md`}>
                <Shield size={10} className={theme.text} />
                <span className={`text-[10px] font-bold ${theme.text} uppercase tracking-widest`}>Rare Element</span>
            </div>
        </div>
      </>
    );
  }

  // --- VARIANT 2: TACTICAL HUD (Cyber, Cosmic, Dark, Light) ---
  return (
    <>
      {/* Hex Grid Overlay (subtle) */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
      
      {/* HUD Frame */}
      <div className={`absolute inset-2 border-[1px] ${theme.border} opacity-60 rounded-lg`} />
      <div className={`absolute inset-3 border-[1px] border-dashed ${theme.border} opacity-30 rounded-lg`} />

      {/* Target Corners */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-white opacity-80 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white opacity-80 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white opacity-80 rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-white opacity-80 rounded-br-lg" />

      {/* Side Tech Scales */}
      <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col gap-1 items-start">
          {[...Array(8)].map((_,i) => (
            <div key={i} className={`h-[2px] ${i%2===0 ? 'w-3' : 'w-2'} ${theme.accent} opacity-60`} />
          ))}
      </div>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-1 items-end">
          {[...Array(8)].map((_,i) => (
            <div key={i} className={`h-[2px] ${i%2===0 ? 'w-3' : 'w-2'} ${theme.accent} opacity-60`} />
          ))}
      </div>

      {/* Floating Crosshair */}
      <div className="absolute top-10 right-10 opacity-40">
        <Crosshair size={16} className={theme.text} />
      </div>

      {/* Rare Badge */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="relative">
              {/* Slanted Background */}
              <div className={`absolute inset-0 bg-neutral-900 border ${theme.border} skew-x-[-12deg] shadow-lg opacity-90`} />
              <div className="relative px-8 py-1.5 flex items-center gap-3">
                  <Activity size={12} className={`${theme.text}`} />
                  <span className={`text-[10px] font-bold ${theme.text} uppercase tracking-[0.25em]`}>Rare Class</span>
                  <div className={`w-2 h-2 ${theme.accent} rounded-full animate-pulse`} />
              </div>
          </div>
      </div>
    </>
  );
};

export default RareFrame;