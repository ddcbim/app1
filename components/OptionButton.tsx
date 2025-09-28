
import React from 'react';

interface OptionButtonProps {
  icon?: React.ReactNode;
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

export const OptionButton: React.FC<OptionButtonProps> = ({ icon, label, isSelected, onClick }) => {
  const baseClasses = "flex-grow flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-md cursor-pointer transition-all duration-200 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500";
  const selectedClasses = "bg-cyan-500 text-white shadow-lg";
  const unselectedClasses = "bg-gray-700 hover:bg-gray-600 text-gray-300";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
    >
      {icon}
      {label}
    </button>
  );
};
