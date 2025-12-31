import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Crown, Gem, Flame, Sword } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const LegendaryFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const isDragon = data.type === CardType.DRAGON || data.type === CardType.FIRE;

  // --- VARIANT 1: DRACONIC / AGGRESSIVE (Dragon, Fire) ---
  if (isDragon) {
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

  // --- VARIANT 2: ROYAL / DIVINE (Standard Legendary) ---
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