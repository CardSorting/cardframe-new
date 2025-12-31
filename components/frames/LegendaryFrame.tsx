
import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Crown, Gem, Flame, Sword, Sun, Feather, Infinity, Diamond, Stars } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const LegendaryFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const variant = data.frameVariant || 'Auto';

  let activeVariant = variant;
  if (activeVariant === 'Auto') {
    if ([CardType.LIGHT, CardType.COSMIC].includes(data.type)) {
      activeVariant = 'Prismatic';
    } else if ([CardType.NATURE, CardType.WATER].includes(data.type)) {
      activeVariant = 'Mythic';
    } else if ([CardType.CYBER, CardType.ELECTRIC].includes(data.type)) {
      activeVariant = 'Quantum';
    } else if ([CardType.DRAGON, CardType.FIRE, CardType.DARK].includes(data.type)) {
      activeVariant = 'Draconic';
    } else if (data.type === CardType.ARCANE) {
        activeVariant = 'Celestial';
    } else {
      activeVariant = 'Royal';
    }
  }

  // --- VARIANT: PRISMATIC (Rainbow/Holo) ---
  if (activeVariant === 'Prismatic') {
      return (
          <>
             {/* Rainbow Gradient Border */}
             <div className="absolute inset-0 p-[6px] rounded-xl overflow-hidden">
                 <div className="absolute inset-0 animate-[spin_4s_linear_infinite]" 
                      style={{ background: 'conic-gradient(from 0deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)' }} />
                 <div className="absolute inset-[6px] bg-black rounded-lg" />
             </div>

             {/* Inner White Shine */}
             <div className="absolute inset-[8px] border border-white/50 rounded-lg opacity-80" />
             
             {/* Diamond Accents */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rotate-45 border-4 border-black flex items-center justify-center shadow-[0_0_20px_white]">
                 <Diamond size={12} className="text-black fill-black" />
             </div>
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rotate-45 border-4 border-black flex items-center justify-center shadow-[0_0_20px_white]">
                 <Diamond size={12} className="text-black fill-black" />
             </div>

             {/* Sparkles */}
             <div className="absolute top-4 left-4 text-white animate-pulse"><Stars size={20} /></div>
             <div className="absolute bottom-4 right-4 text-white animate-pulse"><Stars size={20} /></div>

             {/* Prismatic Text */}
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                 <span className="text-sm font-black italic tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-green-400 to-blue-400 drop-shadow-sm">
                     ULTIMATE
                 </span>
             </div>
          </>
      );
  }

  // --- VARIANT: MYTHIC (High Fantasy) ---
  if (activeVariant === 'Mythic') {
      return (
          <>
             {/* Gold Filigree Border */}
             <div className="absolute inset-0 border-[4px] border-yellow-500/50 rounded-xl" />
             <div className="absolute inset-[4px] border-[2px] border-yellow-200/50 rounded-lg" />
             
             {/* Wing Motifs (SVG) */}
             <div className="absolute -top-6 -left-6 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]">
                 <Feather size={64} className="rotate-[-45deg]" />
             </div>
             <div className="absolute -top-6 -right-6 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]">
                 <Feather size={64} className="rotate-[135deg] scale-x-[-1]" />
             </div>

             {/* Bottom Ornament */}
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-gradient-to-t from-yellow-900/80 to-transparent flex items-end justify-center pb-2">
                 <div className="flex items-center gap-2">
                     <div className="h-[1px] w-8 bg-yellow-400" />
                     <span className="text-sm font-serif italic text-yellow-200 font-bold tracking-widest">MYTHOS</span>
                     <div className="h-[1px] w-8 bg-yellow-400" />
                 </div>
             </div>
          </>
      );
  }

  // --- VARIANT: QUANTUM (Sci-fi Glitch) ---
  if (activeVariant === 'Quantum') {
      return (
          <>
             {/* Data Streams */}
             <div className="absolute inset-0 border border-cyan-400/30 overflow-hidden rounded-xl">
                 <div className="absolute top-0 left-10 w-[1px] h-full bg-cyan-500/20 animate-pulse" />
                 <div className="absolute top-0 right-10 w-[1px] h-full bg-cyan-500/20 animate-pulse delay-75" />
                 <div className="absolute top-10 left-0 w-full h-[1px] bg-purple-500/20 animate-pulse delay-150" />
                 <div className="absolute bottom-10 left-0 w-full h-[1px] bg-purple-500/20 animate-pulse delay-300" />
             </div>

             {/* Corner Brackets */}
             <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-400" />
             <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-purple-400" />

             {/* Center Icon */}
             <div className="absolute top-4 left-1/2 -translate-x-1/2">
                 <Infinity size={28} className="text-white drop-shadow-[0_0_10px_cyan]" />
             </div>

             {/* Glitch Label */}
             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-black/60 border border-white/20 backdrop-blur-md skew-x-12">
                 <span className="text-xs font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 -skew-x-12 block">
                     QUANTUM REALM
                 </span>
             </div>
          </>
      );
  }

  // --- VARIANT: CELESTIAL ---
  if (activeVariant === 'Celestial') {
    return (
      <>
        {/* Orbital Rings */}
        <div className="absolute inset-4 rounded-full border border-white/20 opacity-50" />
        <div className="absolute inset-10 rounded-full border border-white/10 opacity-30" />
        
        {/* Floating Planet Top */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-32 bg-gradient-to-b from-indigo-500/20 to-transparent rounded-full blur-xl" />
        
        {/* Sun Icon */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white">
           <Sun size={32} className="animate-spin-slow" />
        </div>

        {/* Side Arcs */}
        <div className="absolute top-1/2 left-2 -translate-y-1/2 w-1 h-32 bg-white/20 rounded-full" />
        <div className="absolute top-1/2 right-2 -translate-y-1/2 w-1 h-32 bg-white/20 rounded-full" />
        
        {/* Label */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <div className="flex flex-col items-center">
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent mb-2" />
                <span className="text-xs font-serif italic text-white/80">Celestial Legend</span>
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent mt-2" />
            </div>
        </div>
        
        <style>{`
          .animate-spin-slow { animation: spin 10s linear infinite; }
        `}</style>
      </>
    );
  }

  // --- VARIANT: DRACONIC ---
  if (activeVariant === 'Draconic') {
      return (
        <>
           {/* Scaled/Spiked Border Clip Path Effect (Simulated via divs) */}
           <div className="absolute inset-0 border-[4px] border-orange-700/60 rounded-xl" />
           
           {/* Top Spikes */}
           <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-32 h-6 bg-gradient-to-b from-orange-900 to-transparent" 
                style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }} />
           
           {/* Bottom Spikes */}
           <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-32 h-6 bg-gradient-to-t from-orange-900 to-transparent" 
                style={{ clipPath: 'polygon(0 100%, 50% 0, 100% 100%)' }} />

           {/* Inner Border */}
           <div className={`absolute inset-2 border-2 ${theme.border} opacity-80 rounded-lg`} />

           {/* Dragon Eyes/Gems Corners */}
           <div className="absolute top-3 left-3 w-3 h-3 bg-red-500 rotate-45 border border-yellow-500 shadow-[0_0_10px_red]" />
           <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rotate-45 border border-yellow-500 shadow-[0_0_10px_red]" />

           {/* Header Icon */}
           <div className="absolute top-2 left-1/2 -translate-x-1/2">
                <Flame size={24} className="text-orange-500 drop-shadow-[0_0_8px_rgba(255,100,0,0.8)] animate-pulse" />
           </div>

           {/* Heavy Footer */}
           <div className="absolute bottom-5 inset-x-4 h-14 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-950 to-transparent opacity-90" />
                <div className="relative flex items-center gap-3 border-y border-orange-500/50 py-2 w-full justify-center bg-black/40">
                    <Sword size={14} className="text-orange-500 rotate-45" />
                    <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-orange-600 uppercase tracking-widest font-['Rajdhani']">
                        Legendary
                    </span>
                    <Sword size={14} className="text-orange-500 -rotate-45" />
                </div>
           </div>
        </>
      );
  }

  // --- VARIANT: ROYAL (Default) ---
  return (
    <>
       {/* Heavy Metallic Border */}
       <div className={`absolute inset-0 border-[3px] border-white/20 rounded-xl`} />
       <div className={`absolute inset-1 border-[1px] ${theme.border} opacity-50 rounded-lg`} />
       
       {/* Header Crest Area */}
       <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/80 to-transparent flex justify-center pt-2">
           <div className="relative">
               {/* Wing/Filigree shapes behind */}
               <div className={`absolute top-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-${theme.iconColor.split('-')[1]}-500 blur-md opacity-40`} />
               <Gem size={28} className={`${theme.text} drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] fill-current relative z-10`} />
               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-white to-transparent opacity-50" />
           </div>
       </div>

       {/* Side Pillars */}
       <div className="absolute top-12 bottom-12 left-2 w-1.5 flex flex-col gap-1">
          <div className={`flex-1 bg-gradient-to-b from-transparent via-${theme.iconColor.split('-')[1]}-400 to-transparent opacity-60`} />
       </div>
       <div className="absolute top-12 bottom-12 right-2 w-1.5 flex flex-col gap-1">
          <div className={`flex-1 bg-gradient-to-b from-transparent via-${theme.iconColor.split('-')[1]}-400 to-transparent opacity-60`} />
       </div>

       {/* Footer Nameplate */}
       <div className="absolute bottom-5 inset-x-6 h-12">
           <div className="relative w-full h-full flex items-center justify-center">
                {/* Decorative Background for plate */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-neutral-900 to-transparent border-y border-white/10`} />
                
                <div className="flex items-center gap-3 z-10">
                    <Crown size={14} className={`${theme.text} fill-current`} />
                    <span className={`text-sm font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 uppercase tracking-[0.35em] drop-shadow-sm`}>
                        Legendary
                    </span>
                    <Crown size={14} className={`${theme.text} fill-current`} />
                </div>
           </div>
       </div>

       {/* Corner Ornaments */}
       <div className={`absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 ${theme.border}`} />
       <div className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 ${theme.border}`} />
       <div className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 ${theme.border}`} />
       <div className={`absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 ${theme.border}`} />
    </>
  );
};

export default LegendaryFrame;
