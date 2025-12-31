
import React from 'react';
import { CardData, CardType, HoloSettings, Rarity } from '../types';
import { Upload, Sliders, Palette, Eye, Image as ImageIcon, FileJson, Camera, Film } from 'lucide-react';
import { getFrameVariants } from '../utils/cardHelpers';

interface ControlsProps {
  data: CardData;
  settings: HoloSettings;
  showcaseMode: boolean;
  onUpdateData: (key: keyof CardData, value: any) => void;
  onUpdateSettings: (key: keyof HoloSettings, value: any) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onVideoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleShowcase: () => void;
  onOpenJson: () => void;
  onSaveImage: () => void;
}

const Controls: React.FC<ControlsProps> = ({ 
  data, 
  settings, 
  showcaseMode,
  onUpdateData, 
  onUpdateSettings,
  onImageUpload,
  onVideoUpload,
  onToggleShowcase,
  onOpenJson,
  onSaveImage
}) => {
  
  const frameVariants = getFrameVariants(data.rarity);

  return (
    <div className="w-full h-full overflow-y-auto p-6 space-y-8 bg-neutral-900/50 backdrop-blur-sm border-l border-white/10">
      
      {/* Header / Mode Switch */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-white tracking-wide mr-auto">Configuration</h2>
        
        <button 
          onClick={onSaveImage}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-800 border border-gray-600 text-gray-400 hover:bg-gray-700 hover:text-white transition-all group"
          title="Save as PNG"
        >
          <Camera size={14} className="group-hover:text-emerald-400 transition-colors" />
          <span className="hidden sm:inline">PNG</span>
        </button>

        <button 
          onClick={onOpenJson}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-800 border border-gray-600 text-gray-400 hover:bg-gray-700 hover:text-white transition-all group"
          title="Export JSON"
        >
          <FileJson size={14} className="group-hover:text-indigo-400 transition-colors" />
          <span className="hidden sm:inline">JSON</span>
        </button>

        <button 
          onClick={onToggleShowcase}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
            showcaseMode 
            ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]' 
            : 'bg-gray-800 border-gray-600 text-gray-400 hover:bg-gray-700'
          }`}
        >
          <Eye size={14} />
          {showcaseMode ? 'Active' : 'Showcase'}
        </button>
      </div>

      <hr className="border-gray-800" />

      {/* Section 1: Image Assets */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
             <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                <Upload size={16} /> Assets
             </h3>
        </div>
        
        {/* Front Art Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Static Image */}
          <div className="space-y-1">
              <label className="text-xs text-gray-500 ml-1">Static Art</label>
              <div className="relative group h-24">
                  <input 
                      type="file" 
                      accept="image/*" 
                      onChange={onImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="h-full border-2 border-dashed border-gray-700 group-hover:border-indigo-500 rounded-lg p-2 text-center transition-colors bg-gray-800/30 flex flex-col items-center justify-center gap-2">
                      <ImageIcon size={14} className="text-gray-400" />
                      <p className="text-[10px] font-medium leading-tight text-gray-300 group-hover:text-indigo-400">
                          Image
                      </p>
                  </div>
              </div>
          </div>

          {/* Video Input */}
          <div className="space-y-1">
              <label className="text-xs text-gray-500 ml-1">Motion Art</label>
              <div className="relative group h-24">
                  <input 
                      type="file" 
                      accept="video/*" 
                      onChange={onVideoUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="h-full border-2 border-dashed border-gray-700 group-hover:border-indigo-500 rounded-lg p-2 text-center transition-colors bg-gray-800/30 flex flex-col items-center justify-center gap-2">
                      <Film size={14} className="text-gray-400" />
                      <p className="text-[10px] text-gray-300 group-hover:text-indigo-400 font-medium leading-tight">
                          {data.videoSrc ? 'Replace Video' : 'Video MP4'}
                      </p>
                  </div>
              </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-800" />

      {/* Section 2: Frame Appearance */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
            <Palette size={16} /> Frame Aesthetics
        </h3>
        
        <div className="grid grid-cols-1 gap-4">
            <div>
                <label className="block text-xs text-gray-500 mb-1">Theme / Color</label>
                <select 
                    value={data.type}
                    onChange={(e) => onUpdateData('type', e.target.value)}
                    className="w-full bg-black/40 border border-gray-700 rounded px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none text-white appearance-none"
                >
                    {Object.values(CardType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                  <label className="block text-xs text-gray-500 mb-1">Rarity Class</label>
                  <select 
                      value={data.rarity}
                      onChange={(e) => {
                        onUpdateData('rarity', e.target.value);
                        onUpdateData('frameVariant', 'Auto'); // Reset variant on rarity change
                      }}
                      className="w-full bg-black/40 border border-gray-700 rounded px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none text-white appearance-none"
                  >
                      {Object.values(Rarity).map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
              </div>
              
              <div>
                  <label className="block text-xs text-gray-500 mb-1">Frame Style</label>
                  <select 
                      value={data.frameVariant || 'Auto'}
                      onChange={(e) => onUpdateData('frameVariant', e.target.value)}
                      className="w-full bg-black/40 border border-gray-700 rounded px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none text-white appearance-none"
                  >
                      {frameVariants.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
              </div>
            </div>
        </div>
      </div>

      <hr className="border-gray-800" />

      {/* Section 3: Holo Config */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
            <Sliders size={16} /> Holo Settings
        </h3>

        <div>
            <div className="flex justify-between mb-1">
                <label className="text-xs text-gray-500">Tilt Intensity</label>
                <span className="text-xs text-gray-400">{settings.tiltIntensity.toFixed(1)}</span>
            </div>
            <input 
                type="range" 
                min="0" 
                max="30" 
                step="1"
                value={settings.tiltIntensity}
                onChange={(e) => onUpdateSettings('tiltIntensity', parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
        </div>

        <div>
            <div className="flex justify-between mb-1">
                <label className="text-xs text-gray-500">Foil Opacity</label>
                <span className="text-xs text-gray-400">{settings.holoOpacity.toFixed(2)}</span>
            </div>
            <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={settings.holoOpacity}
                onChange={(e) => onUpdateSettings('holoOpacity', parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
        </div>

        <div>
            <div className="flex justify-between mb-1">
                <label className="text-xs text-gray-500">Glare Opacity</label>
                <span className="text-xs text-gray-400">{settings.glareOpacity.toFixed(2)}</span>
            </div>
            <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={settings.glareOpacity}
                onChange={(e) => onUpdateSettings('glareOpacity', parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
        </div>
        
        <div>
            <label className="block text-xs text-gray-500 mb-2">Foil Pattern</label>
            <div className="grid grid-cols-3 gap-2">
                {['diagonal', 'radial', 'sparkles'].map((p) => (
                    <button
                        key={p}
                        onClick={() => onUpdateSettings('pattern', p)}
                        className={`text-xs py-2 px-1 rounded capitalize transition-all border ${
                            settings.pattern === p 
                            ? 'bg-indigo-600 border-indigo-500 text-white' 
                            : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700'
                        }`}
                    >
                        {p}
                    </button>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Controls;
