
import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Disc, Sparkles, Zap, Aperture, Ghost, Skull, CloudLightning, Settings, Gauge } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const EpicFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const variant = data.frameVariant || 'Auto';

  let activeVariant = variant;
  if (activeVariant === 'Auto') {
    if ([CardType.EARTH, CardType.FIRE].includes(data.type)) {
      activeVariant = 'Steampunk';
    } else if ([CardType.CYBER, CardType.ELECTRIC].includes(data.type)) {
      activeVariant = 'Neon';
    } else if ([CardType.DARK, CardType.DRAGON].includes(data.type)) {
      activeVariant = 'Gothic';
    } else if ([CardType.LIGHT, CardType.COSMIC].includes(data.type)) {
      activeVariant = 'Divine';
    } else {
      activeVariant = 'Organic';
    }
  }

  // --- VARIANT: STEAMPUNK (Industrial/Brass) ---
  if (activeVariant === 'Steampunk') {
      return (
          <>
             {/* Brass Pipes Border */}
             <div className="absolute inset-2 border-[8px] border-amber-800/80 rounded-xl" 
                  style={{ boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8), 0 0 5px rgba(0,0,0,0.8)' }} />
             
             {/* Corner Gears */}
             <div className="absolute -top-1 -left-1 text-amber-600 animate-[spin_10s_linear_infinite]"><Settings size={32} /></div>
             <div className="absolute -bottom-1 -right-1 text-amber-600 animate-[spin_10s_linear_infinite_reverse]"><Settings size={32} /></div>

             {/* Side Vents */}
             <div className="absolute top-1/2 right-0 -translate-y-1/2 flex flex-col gap-1 p-1 bg-amber-950 border border-amber-700 rounded-l-md">
                 <div className="w-1 h-8 bg-black/50 rounded-full" />
                 <div className="w-1 h-8 bg-black/50 rounded-full" />
             </div>

             {/* Pressure Gauge */}
             <div className="absolute bottom-8 left-4 text-amber-500/80">
                 <Gauge size={24} />
             </div>

             {/* Nameplate */}
             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-amber-950 border-2 border-amber-600 px-4 py-1 rounded-sm shadow-lg">
                 <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest font-serif">Aether-Drive</span>
             </div>
          </>
      );
  }

  // --- VARIANT: NEON (Cyberpunk) ---
  if (activeVariant === 'Neon') {
      return (
        <>
           {/* Outer Glow Box */}
           <div className={`absolute inset-[8px] border-2 ${theme.border} rounded-lg shadow-[0_0_20px_currentColor] opacity-80`} />
           
           {/* Inner Neon Tubes */}
           <div className="absolute inset-[16px] pointer-events-none">
               <div className={`absolute top-0 left-0 w-full h-[2px] ${theme.accent} shadow-[0_0_10px_white]`} />
               <div className={`absolute bottom-0 left-0 w-full h-[2px] ${theme.accent} shadow-[0_0_10px_white]`} />
               <div className={`absolute left-0 top-0 h-full w-[2px] ${theme.accent} shadow-[0_0_10px_white]`} />
               <div className={`absolute right-0 top-0 h-full w-[2px] ${theme.accent} shadow-[0_0_10px_white]`} />
           </div>

           {/* Japanese Text / Barcode decoration */}
           <div className="absolute top-4 right-4 flex flex-col items-end gap-1 opacity-80">
               <div className={`w-12 h-1 ${theme.accent}`} />
               <div className={`w-8 h-1 ${theme.accent}`} />
               <div className={`w-10 h-1 ${theme.accent}`} />
           </div>
           
           <div className="absolute bottom-6 left-6">
                <Zap size={24} className={`${theme.text} drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]`} />
           </div>

           {/* Label */}
           <div className="absolute bottom-8 right-6 bg-black/80 px-2 border border-white/40">
               <span className={`text-xs font-mono text-white`}>SYS.OVERLOAD</span>
           </div>
        </>
      );
  }

  // --- VARIANT: GOTHIC (Dark Fantasy) ---
  if (activeVariant === 'Gothic') {
      return (
          <>
             {/* Ornate Ironwork Pattern */}
             <div className="absolute inset-0 border-[16px] border-neutral-950 rounded-xl" />
             <div className="absolute inset-[16px] border border-stone-600 opacity-50" />
             
             {/* Spikes */}
             <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-neutral-900" />
             <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-neutral-900" />

             {/* Corner Skulls/Ornaments */}
             <div className="absolute top-2 left-2 text-stone-500"><Skull size={18} /></div>
             <div className="absolute top-2 right-2 text-stone-500"><Skull size={18} /></div>
             
             {/* Red Accent Gems */}
             <div className="absolute top-1/2 left-1 -translate-y-1/2 w-2 h-2 bg-red-900 rounded-full border border-red-700 shadow-[0_0_5px_red]" />
             <div className="absolute top-1/2 right-1 -translate-y-1/2 w-2 h-2 bg-red-900 rounded-full border border-red-700 shadow-[0_0_5px_red]" />

             {/* Footer Scroll */}
             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-32 h-8 bg-stone-900 flex items-center justify-center border border-stone-700 rounded-sm">
                 <span className="text-[10px] font-serif text-stone-400 tracking-widest">FORSAKEN</span>
             </div>
          </>
      );
  }

  // --- VARIANT: NIGHTMARE (Dark/Spiky) ---
  if (activeVariant === 'Nightmare') {
    return (
      <>
        {/* Jagged Border */}
        <div className={`absolute inset-0 border-[3px] border-neutral-900 rounded-xl overflow-hidden`}>
           {/* Top Jagged Shape */}
           <div className={`absolute top-0 left-0 right-0 h-16 bg-gradient-to-b ${theme.gradient} opacity-80`} 
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 40%, 80% 100%, 60% 40%, 40% 90%, 20% 40%, 0 80%)' }} />
           
           {/* Bottom Jagged Shape */}
           <div className={`absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t ${theme.gradient} opacity-80`} 
                style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 60%, 80% 20%, 60% 60%, 40% 10%, 20% 60%, 0 20%)' }} />
        </div>

        {/* Inner glow */}
        <div className={`absolute inset-4 border border-dashed ${theme.border} opacity-50 rounded-lg`} />
        
        {/* Floating Icons */}
        <div className="absolute top-4 left-4 opacity-70 animate-pulse">
            <Ghost size={20} className={theme.text} />
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
             <span className={`text-sm font-['Rajdhani'] font-bold ${theme.text} tracking-[0.4em] uppercase drop-shadow-[0_0_5px_rgba(0,0,0,1)]`}>Nightmare</span>
        </div>
      </>
    );
  }

  // --- VARIANT: DIVINE (Cosmic) ---
  if (activeVariant === 'Divine') {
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

  // --- VARIANT: ORGANIC (Default) ---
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
