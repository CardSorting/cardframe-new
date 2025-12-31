import React, { useRef, useState, useCallback, useEffect } from 'react';
import { CardData, HoloSettings } from '../types';
import CardFront from './CardFront';
import CardBack from './CardBack';

interface HoloCardProps {
  data: CardData;
  settings: HoloSettings;
  showcase?: boolean;
}

const HoloCard: React.FC<HoloCardProps> = ({ data, settings, showcase = false }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Render state
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  // Refs for physics engine (to maintain values between renders without triggering them)
  const target = useRef({ x: 0, y: 0, cx: 50, cy: 50 });
  const current = useRef({ x: 0, y: 0, cx: 50, cy: 50 });

  // Physics Animation Loop: Interpolates current values towards target values
  useEffect(() => {
    if (showcase) return;

    let frameId: number;
    // Damping factor: 0.1 = heavy/smooth, 0.2 = light/snappy
    const damping = 0.12; 

    const animate = () => {
      // Linear Interpolation
      const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

      // Calculate next step
      const nextX = lerp(current.current.x, target.current.x, damping);
      const nextY = lerp(current.current.y, target.current.y, damping);
      const nextCX = lerp(current.current.cx, target.current.cx, damping);
      const nextCY = lerp(current.current.cy, target.current.cy, damping);

      // Check for significant change to avoid unnecessary renders when settled
      const deltaRot = Math.abs(nextX - current.current.x) + Math.abs(nextY - current.current.y);
      const deltaCur = Math.abs(nextCX - current.current.cx) + Math.abs(nextCY - current.current.cy);

      current.current = { x: nextX, y: nextY, cx: nextCX, cy: nextCY };

      // Update state if moving, or ensure we render at least once when settling
      if (deltaRot > 0.001 || deltaCur > 0.001) {
        setRotation({ x: nextX, y: nextY });
        setCursor({ x: nextCX, y: nextCY });
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [showcase]);


  // Showcase Mode Animation Loop
  useEffect(() => {
    if (!showcase) {
      // Upon exiting showcase, reset target to neutral so physics loop handles the return
      target.current = { x: 0, y: 0, cx: 50, cy: 50 };
      return;
    }

    let frameId: number;
    const start = performance.now();

    const animate = (t: number) => {
      const elapsed = t - start;
      const seconds = elapsed / 1000;
      
      // Dynamic Lighting Lissajous pattern
      const cx = 50 + Math.cos(seconds * 1.5) * 45;
      const cy = 50 + Math.sin(seconds * 2.1) * 45;
      
      // Dynamic Physics Sway
      const rotX = Math.sin(seconds * 1.1) * 12;
      const rotY = Math.cos(seconds * 0.9) * 15;

      setCursor({ x: cx, y: cy });
      setRotation({ x: rotX, y: rotY });

      // Sync physics refs to current state to prevent jumps when toggling modes
      current.current = { x: rotX, y: rotY, cx, cy };
      target.current = { x: rotX, y: rotY, cx, cy };

      setIsHovering(true);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [showcase]);

  // Reset to neutral position when mouse leaves
  const handleMouseLeave = useCallback(() => {
    if (showcase) return;
    setIsHovering(false);
    // Set target to center, physics loop will interpolate smoothly back to 0
    target.current = { ...target.current, x: 0, y: 0, cx: 50, cy: 50 };
  }, [showcase]);

  // Update target values on mouse move
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (showcase) return;
    if (!cardRef.current) return;

    setIsHovering(true);
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = (mouseX / width) * 100;
    const yPct = (mouseY / height) * 100;

    const xRotation = ((yPct - 50) / 50) * -1 * settings.tiltIntensity;
    const yRotation = ((xPct - 50) / 50) * settings.tiltIntensity;

    // Update target refs for the animation loop
    target.current = {
      x: xRotation,
      y: yRotation,
      cx: xPct,
      cy: yPct
    };
  }, [settings.tiltIntensity, showcase]);

  // Generate dynamic styles for the holo effect
  const cardStyle = {
    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1, 1, 1)`,
    // IMPORTANT: Disable CSS transition for transform during interaction so JS physics loop has full control
    transition: 'none',
  };

  const glareStyle: React.CSSProperties = {
    opacity: isHovering ? settings.glareOpacity : 0,
    background: `radial-gradient(
      farthest-corner circle at ${cursor.x}% ${cursor.y}%,
      rgba(255, 255, 255, 0.8) 0%,
      rgba(255, 255, 255, 0.65) 10%,
      rgba(255, 255, 255, 0) 60%
    )`,
    mixBlendMode: 'overlay',
    transition: 'opacity 0.3s ease', // Keep opacity transition for fade in/out
  };

  const foilStyle: React.CSSProperties = {
    opacity: settings.holoOpacity,
    background: settings.pattern === 'sparkles' 
      ? `url("https://grainy-gradients.vercel.app/noise.svg"), linear-gradient(115deg, transparent 20%, rgba(255,0,128,0.5) 30%, rgba(0,255,255,0.5) 70%, transparent 80%)`
      : `linear-gradient(115deg, transparent 0%, rgba(255,0,0,0.4) ${cursor.x - 20}%, rgba(0,255,0,0.4) ${cursor.x}%, rgba(0,0,255,0.4) ${cursor.x + 20}%, transparent 100%)`,
    backgroundPosition: `${50 + (cursor.x - 50) / 5}% ${50 + (cursor.y - 50) / 5}%`,
    mixBlendMode: 'color-dodge',
    filter: `brightness(1.5) contrast(1.2)`,
  };

  const maskStyle: React.CSSProperties = {
    opacity: settings.maskOpacity,
    background: `linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.3) 45%, rgba(255,255,255,0) 50%)`,
    backgroundPosition: `${cursor.x}% ${cursor.y}%`,
    mixBlendMode: 'soft-light',
  };

  return (
    <div className={`relative w-full h-full flex items-center justify-center p-4 ${showcase ? 'pointer-events-none' : ''}`}>
      {/* 3D Container Wrapper */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-[340px] h-[500px] rounded-xl shadow-2xl will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          ...cardStyle,
          boxShadow: isHovering 
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.7)' 
            : '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
        }}
      >
        <CardFront 
          data={data} 
          foilStyle={foilStyle} 
          glareStyle={glareStyle} 
          maskStyle={maskStyle} 
        />
        <CardBack 
          data={data} 
          foilStyle={foilStyle} 
          glareStyle={glareStyle} 
          maskStyle={maskStyle} 
        />
      </div>
    </div>
  );
};

export default HoloCard;