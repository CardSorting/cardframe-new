
import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Box, Leaf, Cpu, Ruler, Grid } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const CommonFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  const variant = data.frameVariant || 'Auto';

  // Logic to determine variant if Auto
  let activeVariant = variant;
  if (activeVariant === 'Auto') {
    if (data.type === CardType.ELECTRIC) {
       activeVariant = 'Blueprint';
    } else if (data.type === CardType.CYBER) {
       activeVariant = 'Retro'; 
    } else if ([CardType.NATURE, CardType.EARTH, CardType.WATER].includes(data.type)) {
      activeVariant = 'Nature';
    } else if ([CardType.ARCANE, CardType.COSMIC, CardType.FIRE, CardType.DRAGON].includes(data.type)) {
      activeVariant = 'Magical';
    } else {
      activeVariant = 'Standard';
    }
  }

  // --- VARIANT: BLUEPRINT (Technical) ---
  if (activeVariant === 'Blueprint') {
      return (
        <>
           {/* Blueprint Grid Background */}
           <div className="absolute inset-0 bg-blue-900/20 border-4 border-blue-500/50 rounded-xl overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                     style={{ backgroundImage: 'linear-gradient(#60a5fa 1px, transparent 1px), linear-gradient(90deg, #60a5fa 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                </div>
           </div>

           {/* Dotted Guidelines */}
           <div className="absolute top-8 left-0 w-full h-[1px] border-t border-dashed border-blue-400/40" />
           <div className="absolute bottom-16 left-0 w-full h-[1px] border-t border-dashed border-blue-400/40" />
           <div className="absolute top-0 left-8 h-full w-[1px] border-l border-dashed border-blue-400/40" />
           <div className="absolute top-0 right-8 h-full w-[1px] border-l border-dashed border-blue-400/40" />

           {/* Corner Markers */}
           <div className="absolute top-2 left-2 text-blue-400/60"><Grid size={12} /></div>
           <div className="absolute bottom-2 right-2 text-blue-400/60"><Grid size={12} /></div>

           {/* Technical Footer */}
           <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-blue-950/80 px-4 py-1 border border-blue-500/30 rounded-sm">
                <Ruler size={10} className="text-blue-400" />
                <span className="text-[9px] font-mono text-blue-300 tracking-widest uppercase">SCHEMATIC.V1</span>
           </div>
        </>
      );
  }

  // --- VARIANT: RETRO (Pixel/8-bit) ---
  if (activeVariant === 'Retro') {
    return (
      <>
        {/* Pixel Art Border Simulation */}
        <div className="absolute inset-0 border-[6px] border-neutral-900 rounded-none" />
        <div className="absolute inset-[6px] border-[4px] border-white/20 rounded-none" />
        
        {/* Pixel Corners */}
        <div className="absolute top-0 left-0 w-4 h-4 bg-neutral-900" />
        <div className="absolute top-1 left-1 w-2 h-2 bg-white/40" />
        
        <div className="absolute top-0 right-0 w-4 h-4 bg-neutral-900" />
        <div className="absolute top-1 right-1 w-2 h-2 bg-white/40" />

        <div className="absolute bottom-0 left-0 w-4 h-4 bg-neutral-900" />
        <div className="absolute bottom-1 left-1 w-2 h-2 bg-white/40" />

        <div className="absolute bottom-0 right-0 w-4 h-4 bg-neutral-900" />
        <div className="absolute bottom-1 right-1 w-2 h-2 bg-white/40" />

        {/* Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.2)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50" />

        {/* Footer Text */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-neutral-900 px-4 py-2 border-2 border-white/20 shadow-[4px_4px_0_rgba(0,0,0,0.5)]">
           <span className={`text-xs font-mono font-bold ${theme.text} uppercase`}>LVL.1 {data.type}</span>
        </div>
      </>
    );
  }

  // --- VARIANT: STANDARD (Clean, minimal) ---
  if (activeVariant === 'Standard') {
    return (
      <>
        {/* Clean Outer Border */}
        <div className="absolute inset-0 border-[10px] border-neutral-800 rounded-xl" />
        <div className="absolute inset-[10px] border border-white/20 rounded-lg opacity-40" />
        
        {/* Simple Corner Accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-white/30 rounded-tl-lg" />
        <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-white/30 rounded-tr-lg" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-white/30 rounded-bl-lg" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-white/30 rounded-br-lg" />

        {/* Footer Type Label */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-neutral-900/80 px-6 py-1 rounded-full border border-neutral-700">
           <span className={`text-[10px] font-bold ${theme.text} uppercase tracking-widest`}>{data.type}</span>
        </div>
      </>
    );
  }

  // --- VARIANT: INDUSTRIAL (Tech) ---
  if (activeVariant === 'Industrial') {
    return (
      <>
        {/* Outer reinforced frame */}
        <div className="absolute inset-0 border-[12px] border-neutral-900/80 rounded-xl backdrop-blur-[2px]" />
        <div className="absolute inset-[10px] border border-white/20 rounded-lg opacity-50" />
        
        {/* Corner Bolts */}
        {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-3 h-3 flex items-center justify-center bg-neutral-800 rounded-sm border border-neutral-600 shadow-md`}>
            <div className="w-1 h-1 bg-neutral-400 rounded-full" />
          </div>
        ))}

        {/* Technical readout lines */}
        <div className="absolute top-1/2 left-3 -translate-y-1/2 w-[2px] h-12 bg-neutral-700/80" />
        <div className="absolute top-1/2 right-3 -translate-y-1/2 w-[2px] h-12 bg-neutral-700/80" />

        {/* Footer Plate */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-neutral-900/90 border border-neutral-700 rounded-full flex items-center justify-between px-1 shadow-lg">
            <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center border border-neutral-600">
               <Box size={10} className="text-gray-400" />
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Standard Issue</span>
            {/* Fake Barcode */}
            <div className="flex gap-[1px] h-3 opacity-50 mr-2">
               <div className="w-[1px] bg-white" />
               <div className="w-[2px] bg-white" />
               <div className="w-[1px] bg-transparent" />
               <div className="w-[1px] bg-white" />
               <div className="w-[3px] bg-white" />
               <div className="w-[1px] bg-white" />
            </div>
        </div>
      </>
    );
  }

  // --- VARIANT: NATURE (Rustic) ---
  if (activeVariant === 'Nature') {
    return (
      <>
        {/* Wood/Stone Texture Border */}
        <div className="absolute inset-0 border-[14px] border-stone-900/90 rounded-xl" />
        <div className={`absolute inset-[14px] border-[1px] ${theme.border} opacity-30 rounded-lg`} />

        {/* Corner Leaves/Stones */}
        <div className="absolute top-2 left-2 text-stone-600"><Leaf size={16} className={`fill-current ${theme.text} opacity-60`} /></div>
        <div className="absolute top-2 right-2 text-stone-600"><Leaf size={16} className={`fill-current ${theme.text} opacity-60 scale-x-[-1]`} /></div>
        <div className="absolute bottom-2 left-2 text-stone-600"><Leaf size={16} className={`fill-current ${theme.text} opacity-60 scale-y-[-1]`} /></div>
        <div className="absolute bottom-2 right-2 text-stone-600"><Leaf size={16} className={`fill-current ${theme.text} opacity-60 scale-[-1]`} /></div>

        {/* Footer Scroll */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-8">
            <div className="absolute inset-0 bg-stone-800 border border-stone-600 rounded-sm flex items-center justify-center shadow-lg">
               <span className={`text-[10px] font-serif font-bold ${theme.text} tracking-[0.1em] opacity-80`}>COMMON FLORA</span>
            </div>
            {/* Decorative edges */}
            <div className="absolute top-0 -left-2 w-2 h-full bg-stone-900 skew-x-12 border-l border-stone-700" />
            <div className="absolute top-0 -right-2 w-2 h-full bg-stone-900 -skew-x-12 border-r border-stone-700" />
        </div>
      </>
    );
  }

  // --- VARIANT: MAGICAL (Arcane default) ---
  return (
    <>
      {/* Simple Runic Border */}
      <div className="absolute inset-0 border-[8px] border-slate-900/90 rounded-xl" />
      <div className={`absolute inset-4 border ${theme.border} opacity-40 rounded-lg`} />
      
      {/* Corner Runes */}
      <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-current opacity-50" style={{ color: theme.iconColor.includes('text-white') ? 'white' : 'currentColor' }} />
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-current opacity-50" style={{ color: theme.iconColor.includes('text-white') ? 'white' : 'currentColor' }} />
      <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-current opacity-50" style={{ color: theme.iconColor.includes('text-white') ? 'white' : 'currentColor' }} />
      <div className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-current opacity-50" style={{ color: theme.iconColor.includes('text-white') ? 'white' : 'currentColor' }} />

      {/* Footer Gem */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
          <div className={`w-12 h-[1px] ${theme.accent}`} />
          <span className="text-[9px] uppercase tracking-widest text-gray-400">Initiate</span>
          <div className={`w-12 h-[1px] ${theme.accent}`} />
      </div>
    </>
  );
};

export default CommonFrame;
