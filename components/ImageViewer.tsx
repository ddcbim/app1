
import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface ImageViewerProps {
  originalImage: string;
  editedImage: string | null;
  isLoading: boolean;
  activeTab: 'edit' | 'preview';
  setActiveTab: (tab: 'edit' | 'preview') => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ originalImage, editedImage, isLoading, activeTab, setActiveTab }) => {
  const displayedImage = activeTab === 'preview' && editedImage ? editedImage : originalImage;

  const downloadImage = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = 'portrait-profile-pro.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="relative">
      <div className="flex border-b border-gray-700 mb-4">
        <button 
          onClick={() => setActiveTab('edit')}
          className={`px-4 py-2 font-semibold transition-colors duration-200 ${activeTab === 'edit' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-white'}`}
        >
          Original
        </button>
        <button 
          onClick={() => setActiveTab('preview')}
          disabled={!editedImage}
          className={`px-4 py-2 font-semibold transition-colors duration-200 disabled:text-gray-600 disabled:cursor-not-allowed ${activeTab === 'preview' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-gray-400 hover:text-white'}`}
        >
          Edited Preview
        </button>
      </div>

      <div className="relative aspect-[2/3] w-full max-w-lg mx-auto bg-gray-800 rounded-lg shadow-2xl overflow-hidden border border-gray-700">
        <img
          src={displayedImage}
          alt={activeTab === 'preview' ? "Edited Portrait" : "Original Portrait"}
          className="w-full h-full object-cover"
        />
        {isLoading && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center z-10">
            <LoadingSpinner />
            <p className="text-lg font-semibold text-cyan-300 mt-4">AI is working its magic...</p>
            <p className="text-gray-400">This may take a moment.</p>
          </div>
        )}
      </div>
      
      {editedImage && !isLoading && (
        <div className="text-center mt-4">
          <button 
            onClick={downloadImage}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
          >
            Download Image
          </button>
        </div>
      )}
    </div>
  );
};
