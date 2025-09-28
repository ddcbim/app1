
import React, { useState, ReactNode } from 'react';

interface ControlSectionProps {
  title: string;
  children: ReactNode;
}

export const ControlSection: React.FC<ControlSectionProps> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border border-gray-700 rounded-lg bg-gray-900/50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-3 text-left font-semibold text-gray-300 hover:bg-gray-700/50 rounded-t-lg"
      >
        <span>{title}</span>
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      {isOpen && (
        <div className="p-3 border-t border-gray-700">
          <div className="flex flex-wrap gap-2">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};
