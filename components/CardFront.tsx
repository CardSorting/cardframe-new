
import React, { useEffect, useRef } from 'react';
import { CardData, Rarity } from '../types';
import { Sparkles } from 'lucide-react';

// Import distinct frame components
import CommonFrame from './frames/CommonFrame';
import RareFrame from './frames/RareFrame';
import EpicFrame from './frames/EpicFrame';
import LegendaryFrame from './frames/LegendaryFrame';
import SecretFrame from './frames/SecretFrame';

interface CardFrontProps {
  data: CardData;
  foilStyle: React.CSSProperties;
  glareStyle: React.CSSProperties;
  maskStyle: React.CSSProperties;
}

const CardFront: React.FC<CardFrontProps> = ({ data, foilStyle, glareStyle, maskStyle }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && data.videoSrc) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => console.warn("Video autoplay prevented:", error));
      }
    }
  }, [data.videoSrc]);

  // Render the specific frame based on rarity
  const renderFrame = () => {
    switch (data.rarity) {
      case Rarity.COMMON:
        return <CommonFrame data={data} />;
      case Rarity.RARE:
        return <RareFrame data={data} />;
      case Rarity.EPIC:
        return <EpicFrame data={data} />;
      case Rarity.LEGENDARY:
        return <LegendaryFrame data={data} />;
      case Rarity.SECRET:
        return <SecretFrame data={data} />;
      default:
        return <CommonFrame data={data} />;
    }
  };

  return (
    <div className="absolute inset-0 bg-gray-950 overflow-hidden rounded-xl shadow-2xl" style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}>
      
      {/* === LAYER 1: Full Size Image/Video (The Photo) === */}
      <div className="absolute inset-0 flex items-center justify-center bg-gray-900 z-0">
        {data.videoSrc ? (
          <video 
            ref={videoRef}
            key={data.videoSrc}
            src={data.videoSrc} 
            className="w-full h-full object-cover pointer-events-none scale-[1.03]"
            autoPlay 
            loop 
            muted 
            playsInline
            controls={false}
          />
        ) : data.imageSrc ? (
          <img 
            src={data.imageSrc} 
            alt="Card Art" 
            className="w-full h-full object-cover pointer-events-none scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 bg-gray-900">
            <Sparkles className="w-16 h-16 opacity-30 animate-pulse mb-4" />
            <span className="text-xs uppercase tracking-[0.2em] opacity-40">No Signal</span>
          </div>
        )}
      </div>

      {/* === LAYER 2: The Rarity Frame Overlay === */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {renderFrame()}
      </div>

      {/* === LAYER 3: Holo Effects (Foil, Glare, Mask) === */}
      <div className="absolute inset-0 z-30 pointer-events-none rounded-xl overflow-hidden">
          <div className="absolute inset-0 transition-opacity duration-300" style={foilStyle} />
          <div className="absolute inset-0 transition-opacity duration-300" style={glareStyle} />
          <div className="absolute inset-0" style={maskStyle} />
          
          {/* Unified Glossy Rim to tie it all together */}
          <div className="absolute inset-0 border-[1px] border-white/20 rounded-xl mix-blend-overlay opacity-50" />
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(200%); }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default CardFront;
