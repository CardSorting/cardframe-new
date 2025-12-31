
import React from 'react';
import { CardData, CardType } from '../../types';
import { AlertTriangle, Fingerprint, FileWarning, EyeOff } from 'lucide-react';

interface FrameProps {
  data?: CardData; // Optional to support existing calls if any
}

const SecretFrame: React.FC<FrameProps> = ({ data }) => {
  const variant = data?.frameVariant || 'Auto';

  let activeVariant = variant;
  if (activeVariant === 'Auto') {
      if (data && [CardType.CYBER, CardType.ELECTRIC, CardType.DARK, CardType.COSMIC, CardType.ARCANE].includes(data.type)) {
          activeVariant = 'Glitch';
      } else {
          activeVariant = 'Redacted';
      }
  }

  // --- VARIANT: REDACTED (Dossier style) ---
  if (activeVariant === 'Redacted') {
    return (
      <>
        {/* Paper/File Texture */}
        <div className="absolute inset-2 bg-yellow-100/5 border border-yellow-200/20 rounded-sm opacity-50" />
        
        {/* Blackout Bars */}
        <div className="absolute top-10 left-6 w-32 h-4 bg-black/90 rotate-[-2deg]" />
        <div className="absolute top-20 right-6 w-24 h-4 bg-black/90 rotate-[1deg]" />
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-6 bg-black/90" />
        
        {/* Stamp */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-red-600 p-2 -rotate-12 opacity-80 mix-blend-multiply bg-red-900/10 backdrop-blur-sm">
           <span className="text-xl font-black text-red-600 tracking-widest">CONFIDENTIAL</span>
        </div>

        {/* Icons */}
        <div className="absolute top-4 right-4 text-red-500/50">
           <EyeOff size={24} />
        </div>
        
        {/* Footer Warning */}
        <div className="absolute bottom-4 left-0 right-0 text-center">
            <span className="text-[9px] font-mono text-red-400">UNAUTHORIZED ACCESS IS PROHIBITED</span>
        </div>
      </>
    );
  }

  // --- VARIANT: GLITCH (Default) ---
  return (
    <>
         {/* Main Glitch Container */}
         <div className="absolute inset-0 overflow-hidden rounded-xl border border-red-500/30">
              
              {/* Redacted / Warning stripes */}
              <div className="absolute top-6 -left-6 w-24 h-4 bg-red-600/20 -rotate-45 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-[1px] bg-red-500/50" />
              </div>
              
              {/* Random Data Blocks */}
              <div className="absolute top-10 right-2 w-2 h-16 flex flex-col gap-0.5 opacity-70">
                  {[...Array(12)].map((_,i) => (
                     <div key={i} className={`w-full h-[2px] ${Math.random() > 0.5 ? 'bg-red-500' : 'bg-transparent'}`} />
                  ))}
              </div>

              {/* Code Overlay (Top Left) */}
              <div className="absolute top-4 left-4 font-mono text-[8px] text-red-500/60 leading-tight">
                 <div>ERR_0X92</div>
                 <div>OVERRIDE</div>
                 <div>SY_LOCK</div>
              </div>

              {/* Moving Scanline */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/5 to-transparent animate-scan z-0 pointer-events-none" />

              {/* Secret Badge */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full flex justify-center">
                  <div className="relative bg-black/80 border border-red-500/50 px-6 py-2 overflow-hidden group">
                      {/* Glitchy background rects */}
                      <div className="absolute top-0 left-0 w-full h-full bg-red-900/10 animate-pulse" />
                      <div className="absolute -left-full top-0 w-full h-full bg-red-500/20 animate-[slide_2s_infinite]" />
                      
                      <div className="flex items-center gap-4 relative z-10">
                          <AlertTriangle size={12} className="text-red-500 animate-pulse" />
                          <div className="flex flex-col items-center leading-none">
                              <span className="text-[8px] text-red-800 tracking-widest mb-[2px]">CLASSIFIED</span>
                              <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-[0.3em] blur-[0.5px]">SECRET</span>
                          </div>
                          <Fingerprint size={12} className="text-red-500 opacity-80" />
                      </div>
                      
                      {/* Corner glitches */}
                      <div className="absolute top-0 left-0 w-1 h-1 bg-red-500" />
                      <div className="absolute bottom-0 right-0 w-1 h-1 bg-red-500" />
                  </div>
              </div>
         </div>
    </>
  );
};

export default SecretFrame;
