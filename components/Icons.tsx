
import React from 'react';

const iconProps = {
  className: "w-4 h-4",
  strokeWidth: "2",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ShirtIcon: React.FC = () => (
  <svg {...iconProps}><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>
);

export const SuitVestIcon: React.FC = () => (
    <svg {...iconProps}><path d="m16 2-4 2-4-2"></path><path d="M12 22a4 4 0 0 0 4-4H8a4 4 0 0 0 4 4Z"></path><path d="M12 2v20"></path><path d="M20.5 14c-2.5-1-2.5-2.5-2.5-4 0-3.5 2-5 2-5"></path><path d="M3.5 14c2.5-1 2.5-2.5 2.5-4 0-3.5-2-5-2-5"></path></svg>
);

export const SparklesIcon: React.FC = () => (
  <svg {...iconProps}><path d="M9.94 18.06 12 22.12 14.06 18.06 18.12 16 14.06 13.94 12 9.88 9.94 13.94 5.88 16 9.94 18.06zM18 4h4M20 2v4"></path></svg>
);

export const LipstickIcon: React.FC = () => (
  <svg {...iconProps}><path d="M8.28 20.39 5.6 23l-3-3 2.6-2.6a1 1 0 0 1 1.4 0l1.68 1.68a1 1 0 0 1 0 1.4Z"></path><path d="m14.2 8.8 2.56 2.56a1 1 0 0 0 1.4 0l3.6-3.6a1 1 0 0 0 0-1.4l-2.56-2.56a1 1 0 0 0-1.4 0Z"></path><path d="M15.62 10.22 10 16l-4-4 5.62-5.62a2 2 0 0 1 2.83 0Z"></path><path d="M18 12.38V21h-5.6a2 2 0 0 1-1.4-.6l-4.2-4.2a2 2 0 0 1 0-2.8l5.6-5.6a2 2 0 0 1 2.8 0Z"></path></svg>
);

export const SwatchBookIcon: React.FC = () => (
  <svg {...iconProps}><path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7l-4-4Z"></path><path d="M12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"></path><path d="M15 3v4h4"></path></svg>
);

export const CameraIcon: React.FC = () => (
    <svg {...iconProps}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg>
);

export const DropletsIcon: React.FC = () => (
    <svg {...iconProps}><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.7-3.3C8.2 7.75 7.19 6.73 7 5.5c-.19-1.23.78-2.5 2.2-2.5 1.7 0 2.8 1.7 2.8 3 0 .23-.02.47-.05.7"></path><path d="M12.6 19.3c1.7-1 2.9-2.7 3.2-4.6.3-1.9-.3-3.9-1.7-5.3-1.4-1.4-3.4-2.1-5.3-1.7-1.9.3-3.6 1.5-4.6 3.2"></path></svg>
);

export const ScissorsIcon: React.FC = () => (
    <svg {...iconProps}><circle cx="6" cy="6" r="3"></circle><path d="M8.12 8.12 12 12"></path><path d="M20 4 8.12 15.88"></path><circle cx="6" cy="18" r="3"></circle><path d="M14.88 14.88 20 20"></path></svg>
);

export const MonitorIcon: React.FC = () => (
    <svg {...iconProps}><rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>
);
