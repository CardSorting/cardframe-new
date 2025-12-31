import React from 'react';
import { CardData, CardType } from '../../types';
import { getTypeTheme } from '../../utils/cardHelpers';
import { Box, Leaf, Scroll, Zap } from 'lucide-react';

interface FrameProps {
  data: CardData;
}

const CommonFrame: React.FC<FrameProps> = ({ data }) => {
  const theme = getTypeTheme(data.type);
  
  // Determine Layout Variant based on Type
  const isNature = [CardType.NATURE, CardType.EARTH, CardType.WATER].includes(data.type);
  const isArcane = [CardType.ARCANE, CardType.COSMIC, CardType.LIGHT, CardType.DARK, CardType.DRAGON, CardType.FIRE].includes(data.type);
  const isTech = [CardType.CYBER, CardType.ELECTRIC].includes(data.type);

  // --- VARIANT 1: TECH / INDUSTRIAL (Cyber, Electric) ---
  if (isTech) {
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

  // --- VARIANT 2: RUSTIC / NATURAL (Nature, Earth, Water) ---
  if (isNature) {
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

  // --- VARIANT 3: MINIMAL ARCANE (Fire, Arcane, etc) ---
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