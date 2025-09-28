
import React, { useState } from 'react';
import type { EditSelections } from '../types';
import { ControlSection } from './ControlSection';
import { OptionButton } from './OptionButton';
import { ShirtIcon, SuitVestIcon, SparklesIcon, LipstickIcon, SwatchBookIcon, CameraIcon, DropletsIcon, ScissorsIcon, MonitorIcon } from './Icons';

interface EditorPanelProps {
  onApply: (selections: EditSelections) => void;
  onReset: () => void;
  isLoading: boolean;
}

const initialSelections: EditSelections = {
  clothing: null,
  skin: { smooth: false, brighten: false },
  makeup: { lipstick: false, blush: false, eyebrows: false },
  background: null,
  filter: null,
  effect: null,
  crop: true,
};

export const EditorPanel: React.FC<EditorPanelProps> = ({ onApply, onReset, isLoading }) => {
  const [selections, setSelections] = useState<EditSelections>(initialSelections);

  const handleToggleSkin = (key: keyof EditSelections['skin']) => {
    setSelections(prev => ({ ...prev, skin: { ...prev.skin, [key]: !prev.skin[key] } }));
  };

  const handleToggleMakeup = (key: keyof EditSelections['makeup']) => {
    setSelections(prev => ({ ...prev, makeup: { ...prev.makeup, [key]: !prev.makeup[key] } }));
  };
  
  const handleApplyClick = () => {
    onApply(selections);
  };

  const handleResetClick = () => {
    setSelections(initialSelections);
    onReset();
  };

  return (
    <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl p-4 border border-gray-700 shadow-lg sticky top-24">
      <h3 className="text-xl font-semibold mb-4 text-cyan-300">Editing Tools</h3>
      <div className="space-y-4">
        <ControlSection title="Change Outfit">
          <OptionButton icon={<SuitVestIcon />} label="Vest" isSelected={selections.clothing === 'vest'} onClick={() => setSelections(s => ({...s, clothing: 'vest'}))} />
          <OptionButton icon={<ShirtIcon />} label="White Shirt" isSelected={selections.clothing === 'shirt'} onClick={() => setSelections(s => ({...s, clothing: 'shirt'}))} />
        </ControlSection>

        <ControlSection title="Skin Retouching">
          <OptionButton icon={<SparklesIcon />} label="Smooth Skin" isSelected={selections.skin.smooth} onClick={() => handleToggleSkin('smooth')} />
          <OptionButton icon={<DropletsIcon />} label="Brighten Skin" isSelected={selections.skin.brighten} onClick={() => handleToggleSkin('brighten')} />
        </ControlSection>

        <ControlSection title="Light Makeup">
          <OptionButton icon={<LipstickIcon />} label="Lipstick" isSelected={selections.makeup.lipstick} onClick={() => handleToggleMakeup('lipstick')} />
          <OptionButton icon={<SparklesIcon />} label="Blush" isSelected={selections.makeup.blush} onClick={() => handleToggleMakeup('blush')} />
          <OptionButton icon={<SparklesIcon />} label="Eyebrows" isSelected={selections.makeup.eyebrows} onClick={() => handleToggleMakeup('eyebrows')} />
        </ControlSection>

        <ControlSection title="Background">
          <div className="grid grid-cols-3 gap-2">
             <OptionButton label="White" isSelected={selections.background === 'white'} onClick={() => setSelections(s => ({...s, background: 'white'}))} />
             <OptionButton label="Blue" isSelected={selections.background === 'blue'} onClick={() => setSelections(s => ({...s, background: 'blue'}))} />
             <OptionButton label="Gray" isSelected={selections.background === 'gray'} onClick={() => setSelections(s => ({...s, background: 'gray'}))} />
          </div>
          <OptionButton icon={<MonitorIcon />} label="Office" isSelected={selections.background === 'office'} onClick={() => setSelections(s => ({...s, background: 'office'}))} />
          <OptionButton icon={<CameraIcon />} label="Studio" isSelected={selections.background === 'studio'} onClick={() => setSelections(s => ({...s, background: 'studio'}))} />
        </ControlSection>

        <ControlSection title="Filters & Effects">
            <OptionButton icon={<SwatchBookIcon />} label="Neutral" isSelected={selections.filter === 'neutral'} onClick={() => setSelections(s => ({...s, filter: 'neutral'}))} />
            <OptionButton icon={<SwatchBookIcon />} label="Professional" isSelected={selections.filter === 'professional'} onClick={() => setSelections(s => ({...s, filter: 'professional'}))} />
            <OptionButton icon={<SparklesIcon />} label="Face Focus" isSelected={selections.effect === 'face_focus'} onClick={() => setSelections(s => ({...s, effect: 'face_focus'}))} />
        </ControlSection>

         <ControlSection title="Export Settings">
            <OptionButton icon={<ScissorsIcon />} label="Crop 4x6" isSelected={selections.crop} onClick={() => setSelections(s => ({...s, crop: !s.crop}))} />
        </ControlSection>
      </div>
      
      <div className="mt-6 space-y-3">
        <button
          onClick={handleApplyClick}
          disabled={isLoading}
          className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-cyan-800 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
        >
          {isLoading ? 'Applying Magic...' : 'Apply Changes'}
        </button>
        <button
          onClick={handleResetClick}
          disabled={isLoading}
          className="w-full bg-gray-600 hover:bg-gray-500 disabled:bg-gray-800 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
        >
          Upload New Image
        </button>
      </div>
    </div>
  );
};
