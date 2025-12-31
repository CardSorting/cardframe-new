
import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Crosshair, Activity, Shield, Triangle, Hexagon, Component, Dna, Droplets } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const RareFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const variant = data.frameVariant || 'Auto';

  let activeVariant = variant;
  if (activeVariant === 'Auto') {
    if ([CardType.CYBER, CardType.ELECTRIC].includes(data.type)) {
      activeVariant = 'Tech';
    } else if ([CardType.ARCANE, CardType.DRAGON].includes(data.type)) {
      activeVariant = 'Arcane';
    } else if ([CardType.NATURE, CardType.DARK].includes(data.type)) {
      activeVariant = 'Bio';
    } else if ([CardType.COSMIC, CardType.LIGHT].includes(data.type)) {
        activeVariant = 'Crystalline';
    } else if (data.type === CardType.EARTH) {
        activeVariant = 'Geometric';
    } else {
      activeVariant = 'Elemental';
    }
  }

  // --- VARIANT: BIO (Organic/Toxic) ---
  if (activeVariant === 'Bio') {
      return (
        <>
            {/* Oozing Border (Clip Path) */}
            <div className="absolute inset-0 border-[6px] border-emerald-900/80 rounded-xl" />
            <div className="absolute top-0 left-0 w-full h-8 bg-emerald-900/80" style={{ clipPath: 'polygon(0 0, 100% 0, 95% 80%, 85% 60%, 75% 90%, 60% 50%, 40% 95%, 20% 60%, 10% 80%, 0 40%)'}} />
            
            {/* Floating Bubbles */}
            <div className="absolute top-10 left-2 w-3 h-3 bg-emerald-500/50 rounded-full animate-bounce" />
            <div className="absolute bottom-20 right-2 w-2 h-2 bg-emerald-500/50 rounded-full animate-bounce delay-100" />
            <div className="absolute top-1/2 left-2 w-2 h-2 bg-emerald-500/50 rounded-full" />

            {/* DNA Helix or Molecule */}
            <div className="absolute bottom-4 right-4 text-emerald-500/60 rotate-45">
                <Dna size={20} />
            </div>

            {/* Toxic Badge */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/60 px-3 py-1 rounded-full border border-emerald-500/50">
                <Droplets size={10} className="text-emerald-500" />
                <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider">HAZARD</span>
            </div>
        </>
      );
  }

  // --- VARIANT: ARCANE (Magic Circle) ---
  if (activeVariant === 'Arcane') {
    return (
      <>
         {/* Rotating Magic Circle Background */}
         <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none overflow-hidden rounded-xl">
             <div className={`w-[400px] h-[400px] border border-dashed ${theme.border} rounded-full animate-[spin_20s_linear_infinite] opacity-50`} />
             <div className={`absolute w-[350px] h-[350px] border ${theme.border} rounded-full animate-[spin_15s_linear_infinite_reverse] opacity-30`} />
         </div>

         {/* Corner Runes */}
         <div className="absolute inset-2 border border-white/10 rounded-lg">
             <div className="absolute top-0 left-0 p-2"><Component size={16} className={theme.text} /></div>
             <div className="absolute top-0 right-0 p-2"><Component size={16} className={`${theme.text} rotate-90`} /></div>
             <div className="absolute bottom-0 left-0 p-2"><Component size={16} className={`${theme.text} -rotate-90`} /></div>
             <div className="absolute bottom-0 right-0 p-2"><Component size={16} className={`${theme.text} rotate-180`} /></div>
         </div>

         {/* Glowing Header */}
         <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
         
         {/* Footer Sigil */}
         <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
             <div className={`w-8 h-8 rounded-full border-2 ${theme.border} flex items-center justify-center bg-black/50 backdrop-blur-sm`}>
                 <div className={`w-4 h-4 ${theme.accent} rotate-45 opacity-80`} />
             </div>
         </div>
      </>
    );
  }

  // --- VARIANT: CRYSTALLINE (Fractal) ---
  if (activeVariant === 'Crystalline') {
      return (
          <>
            {/* Shard Overlay */}
            <div className="absolute inset-0 opacity-40 pointer-events-none" 
                 style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 40%, rgba(255,255,255,0.1) 60%)' }} />
            
            {/* Angular Frame */}
            <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 ${theme.border} opacity-60`} style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)'}} />
                <div className={`absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 ${theme.border} opacity-60`} style={{ clipPath: 'polygon(100% 100%, 0 100%, 100% 0)'}} />
            </div>

            {/* Floating Shards */}
            <div className="absolute top-1/4 right-0 w-2 h-12 bg-white/20 -skew-y-12 backdrop-blur-md" />
            <div className="absolute bottom-1/4 left-0 w-2 h-12 bg-white/20 -skew-y-12 backdrop-blur-md" />

            {/* Label */}
            <div className="absolute bottom-8 left-6 bg-white/10 px-3 py-1 skew-x-[-10deg] border-l-2 border-white">
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Prism</span>
            </div>
          </>
      );
  }

  // --- VARIANT: GEOMETRIC (Sacred geometry) ---
  if (activeVariant === 'Geometric') {
    return (
      <>
        <div className={`absolute inset-0 border-[6px] ${theme.border} opacity-50 rounded-xl mix-blend-overlay`} />
        
        {/* Triangle Overlay Pattern */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
          <div className={`w-[280px] h-[280px] border border-current rotate-45 ${theme.text}`} />
          <div className={`absolute w-[200px] h-[200px] border border-current ${theme.text}`} />
        </div>

        {/* Corner Triangles */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2">
           <Triangle size={16} className={`${theme.text} rotate-180 fill-current opacity-50`} />
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
           <Triangle size={16} className={`${theme.text} fill-current opacity-50`} />
        </div>

        {/* Side Bars */}
        <div className="absolute top-10 bottom-10 left-3 w-[1px] bg-white/20" />
        <div className="absolute top-10 bottom-10 right-3 w-[1px] bg-white/20" />
        
        {/* Label */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <span className={`text-[10px] uppercase tracking-[0.4em] font-light text-white`}>Rare Geometry</span>
        </div>
      </>
    );
  }

  // --- VARIANT: ELEMENTAL ---
  if (activeVariant === 'Elemental') {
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

  // --- VARIANT: TECH (Default) ---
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
